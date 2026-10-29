// Dev-only visual QA helper: capture a page at an exact CSS viewport and scroll
// offset through the Chrome DevTools Protocol. Not part of the production build.
import { writeFile } from "node:fs/promises";

const [url, out, widthArg = "1440", heightArg = "900", scrollArg = "0", waitArg = "3500"] =
  process.argv.slice(2);

if (!url || !out) {
  console.error("usage: node scripts/shot.mjs <url> <out> [width] [height] [scrollY] [waitMs]");
  process.exit(1);
}

const width = Number(widthArg);
const height = Number(heightArg);
const scrollY = Number(scrollArg);
const wait = Number(waitArg);

const targets = await fetch("http://127.0.0.1:9222/json/list").then((r) => r.json());
const target = targets.find((t) => t.type === "page");
if (!target) throw new Error("No CDP page target");

const ws = new WebSocket(target.webSocketDebuggerUrl);
let id = 0;
const pending = new Map();
const events = [];

ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
  } else if (msg.method) {
    events.push(msg);
  }
});

await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve, { once: true });
  ws.addEventListener("error", reject, { once: true });
});

const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const messageId = ++id;
    pending.set(messageId, { resolve, reject });
    ws.send(JSON.stringify({ id: messageId, method, params }));
  });

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width,
  height,
  deviceScaleFactor: 1,
  mobile: width < 700,
});
await send("Page.navigate", { url });
await new Promise((resolve) => setTimeout(resolve, wait));

if (scrollArg && scrollArg !== "0") {
  const expression = /^\d+$/.test(scrollArg)
    ? `window.scrollTo({ top: ${scrollArg}, behavior: "instant" })`
    : `(() => { const el = document.querySelector(${JSON.stringify(scrollArg)}); if (!el) return -1; window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" }); return window.scrollY; })()`;
  const scrolled = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  await new Promise((resolve) => setTimeout(resolve, 1400));
  console.log("scroll result", JSON.stringify(scrolled.result?.value));
}

const result = await send("Page.captureScreenshot", {
  format: "png",
  captureBeyondViewport: false,
  fromSurface: true,
});
await writeFile(out, Buffer.from(result.data, "base64"));

const errors = events
  .filter(
    (e) =>
      e.method === "Runtime.exceptionThrown" ||
      (e.method === "Runtime.consoleAPICalled" && e.params.type === "error"),
  )
  .map((e) =>
    e.method === "Runtime.exceptionThrown"
      ? e.params.exceptionDetails.text
      : e.params.args.map((a) => a.value ?? a.description ?? "").join(" "),
  );

console.log(JSON.stringify({ out, width, height, scrollY, errors }, null, 2));
ws.close();
