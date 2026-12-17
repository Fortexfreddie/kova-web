import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import ts from "typescript";

// Exercise the TypeScript data boundary without Next, a server, or live API data.
// Each test gets fresh modules and a fetch stub; React cache is render-scoped.
function loadShareModules(fetchStub = () => { throw new Error("Unexpected fetch"); }) {
  const modules = new Map();
  function load(name) {
    if (name === "react") return { cache: (fn) => fn };
    if (modules.has(name)) return modules.get(name).exports;
    assert.ok(name.startsWith("@/lib/"));
    const filename = resolve(`${name.slice(2)}.ts`);
    const source = readFileSync(filename, "utf8");
    const compiled = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;
    const loadedModule = { exports: {} };
    modules.set(name, loadedModule);
    runInNewContext(compiled, {
      module: loadedModule,
      exports: loadedModule.exports,
      require: load,
      URL,
      URLSearchParams,
      AbortSignal,
      process: { env: {} },
      fetch: fetchStub,
    }, { filename });
    return loadedModule.exports;
  }
  return { data: load("@/lib/share/data"), navigation: load("@/lib/share/navigation") };
}

const merchantId = "019e85a3-632f-753b-9121-31c53afa9cb1";
const postId = "019eee7c-1a65-72cb-abd5-36643c38c2b8";
const image = `https://minio.kovadml.com/media/images/${postId}`;
const video = `https://minio.kovadml.com/media/videos/${postId}`;
const json = (data, status = 200) => new Response(JSON.stringify({ success: true, data }), {
  status,
  headers: { "Content-Type": "application/json" },
});
const product = {
  id: postId, type: "PRODUCT", category: "Phones", location: "Auchi",
  media: [image, video, image, "https://example.org/fake.jpg"],
  details: { name: "Phone", price: 30000000, condition: "FAIRLY_USED", quantity: 0 },
};

test("showroom queries clamp invalid pages and bound searches", () => {
  const { navigation } = loadShareModules();
  assert.equal(navigation.parseShowroomQuery({ page: "-1" }).page, 1);
  assert.equal(navigation.parseShowroomQuery({ page: "1.5" }).page, 1);
  assert.equal(navigation.parseShowroomQuery({ page: "999999" }).page, 10000);
  assert.equal(navigation.parseShowroomQuery({ q: " a ", page: "2" }).q, "a");
  assert.equal(navigation.parseShowroomQuery({ q: "x".repeat(200) }).q.length, 120);
});

test("return links preserve only local same-merchant search/page context", () => {
  const { navigation } = loadShareModules();
  const path = `/share/seller/${merchantId}/`;
  assert.equal(navigation.showroomReturnPath(`${path}?q=Phone&page=2&bad=value`, merchantId), `${path}?q=Phone&page=2`);
  for (const from of ["https://evil.example/", "//evil.example/", `/share/seller/other/`, `/share/product/${merchantId}/`, "/share/seller/%2F/"]) {
    assert.equal(navigation.showroomReturnPath(from, merchantId), null);
  }
});

test("kobo formatting retains fractional amounts", () => {
  const { data } = loadShareModules();
  assert.equal(data.formatKobo(30000000), "₦300,000");
  assert.equal(data.formatKobo(12345), "₦123.45");
});

test("cards use one paginated search request, safe media, and actual quantities", async () => {
  const requests = [];
  const { data } = loadShareModules(async (url) => {
    requests.push(url);
    return json({ data: [product], hasNext: true });
  });
  const result = await data.getMerchantPosts(merchantId, 2, " Phone ");
  assert.equal(result.status, "ok");
  assert.equal(requests.length, 1);
  assert.match(requests[0], /page=2&limit=20&q=Phone$/);
  assert.equal(result.posts[0].price, "₦300,000");
  assert.equal(result.posts[0].condition, "Fairly Used");
  assert.equal(result.posts[0].quantity, 0);
  assert.equal(result.posts[0].media.length, 2);
  assert.equal(result.posts[0].media[1].type, "video");
  assert.equal(result.hasNext, true);
});

test("malformed post pages are failures, not fabricated empty showrooms", async () => {
  for (const payload of [{ data: [{ id: "bad" }] }, {}, { data: "bad" }]) {
    const { data } = loadShareModules(async () => json(payload));
    assert.equal((await data.getMerchantPosts(merchantId)).status, "error");
  }
  const { data } = loadShareModules(async () => new Response(JSON.stringify({ success: false, data: { data: [] } })));
  assert.equal((await data.getMerchantPosts(merchantId)).status, "error");
});

test("empty pages do not perpetuate a stale hasNext value", async () => {
  const { data } = loadShareModules(async () => json({ data: [], hasNext: true }));
  const result = await data.getMerchantPosts(merchantId);
  assert.equal(result.status, "ok");
  assert.equal(result.posts.length, 0);
  assert.equal(result.hasNext, false);
});

test("merchant reads retry a transient failure once, but never invalid IDs", async () => {
  let calls = 0;
  const { data } = loadShareModules(async () => ++calls === 1 ? json({}, 503) : json({ data: [], hasNext: false }));
  assert.equal((await data.getMerchantPosts(merchantId)).status, "ok");
  assert.equal(calls, 2);
  const invalid = loadShareModules(async () => { throw new Error("Must not fetch"); });
  assert.equal((await invalid.data.getMerchantPosts("../../bad")).status, "error");
});

test("post detail failures are not retried or counted twice", async () => {
  let calls = 0;
  const { data } = loadShareModules(async () => { calls += 1; return json({}, 503); });
  const result = await data.resolveShare("product", postId);
  assert.equal(result.status, "unavailable");
  assert.equal(calls, 1);
});

test("plan badges match mobile and merchant metadata does not load listings", async () => {
  for (const [planName, expected] of [["GOLD", "gold"], ["ELITE ANNUALLY", "gold"], ["STANDARD", "blue"], ["BASIC", null]]) {
    const requests = [];
    const { data } = loadShareModules(async (url) => {
      requests.push(url);
      return json({ username: "merchant", firstname: "Merchant", planName, postCount: 0 });
    });
    const result = await data.resolveShare("seller", merchantId);
    assert.equal(result.status, "ok");
    assert.equal(result.verifiedType, expected);
    assert.equal(requests.length, 1);
    assert.ok(!requests[0].includes("/posts"));
  }
});

test("video-only details keep real fees, duration and media without invented OG imagery", async () => {
  const { data } = loadShareModules(async () => json({
    ...product, type: "PROPERTY", merchantId, media: [video],
    details: { name: "Flat", rent: 10000000, duration: "per session", type: "RENT", agentFee: 0, inspectionFee: 500000, amenities: ["Water"] },
  }));
  const result = await data.resolveShare("property", postId);
  assert.equal(result.status, "ok");
  assert.equal(result.image, null);
  assert.equal(result.videoCount, 1);
  assert.equal(result.media[0].type, "video");
  assert.equal(result.price, "₦100,000 per session");
  assert.equal(result.fees.find((fee) => fee.label === "Agent fee").value, "₦0");
  assert.equal(result.fees.some((fee) => fee.label === "Caution fee"), false);
});
