import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactElement } from "react";

import type { ResolvedShare } from "@/lib/share/data";

const ink = "#12121f";
const inkSoft = "#3d3a4d";
const muted = "#6e6981";
const paper = "#f7f8f9";
const forest = "#0c4317";
const brand = "#2c9b43";
const brandSoft = "#e8ffe8";

function truncate(value: string, max: number): string {
  const collapsed = value.replace(/\s+/g, " ").trim();
  return collapsed.length > max
    ? `${collapsed.slice(0, max - 1).trimEnd()}…`
    : collapsed;
}

/**
 * The 1200x630 card used when a post or merchant has a verified image.
 * It deliberately uses "NGN" instead of the naira glyph so the generated
 * image never depends on a currency symbol being present in the font.
 */
export function shareOgElement(share: ResolvedShare): ReactElement {
  const imageUrl = share.image?.url;
  // A merchant card has no price line, so the three default facts leave a large
  // empty middle. Merchants carry more real numbers (rating, posts, followers,
  // deals), so show them and open the rows up instead.
  const isMerchant = share.entity === "merchant";
  const facts = share.facts.slice(0, isMerchant ? 5 : 3);
  const factRowGap = isMerchant ? 18 : 10;
  const factFontSize = isMerchant ? 24 : 23;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: paper,
        color: ink,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: 470,
          height: 630,
          display: "flex",
          position: "relative",
          background: share.image?.isAvatar ? brandSoft : forest,
          overflow: "hidden",
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt=""
            width={470}
            height={630}
            style={{
              width: 470,
              height: 630,
              objectFit: "cover",
            }}
          />
        ) : null}

        <div
          style={{
            position: "absolute",
            left: 32,
            bottom: 32,
            display: "flex",
            alignItems: "center",
            padding: "10px 18px",
            borderRadius: 999,
            background: "rgba(18, 18, 31, 0.78)",
            color: "#ffffff",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: -0.2,
          }}
        >
          Kova
        </div>
      </div>

      <div
        style={{
          flex: 1,
          height: 630,
          display: "flex",
          flexDirection: "column",
          padding: "54px 58px 46px",
          background: paper,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            color: brand,
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: 2.2,
            textTransform: "uppercase",
          }}
        >
          {truncate(share.eyebrow, 28)}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: share.title.length > 38 ? 54 : 64,
            fontWeight: 700,
            lineHeight: 1.04,
            letterSpacing: -1.8,
            color: ink,
          }}
        >
          {truncate(share.title, 58)}
        </div>

        {share.handle ? (
          <div
            style={{
              display: "flex",
              marginTop: 18,
              color: muted,
              fontSize: 26,
              fontWeight: 400,
            }}
          >
            {truncate(share.handle, 42)}
          </div>
        ) : null}

        {share.priceNgn ? (
          <div
            style={{
              display: "flex",
              marginTop: 22,
              color: forest,
              fontSize: 38,
              fontWeight: 700,
              letterSpacing: -0.8,
            }}
          >
            {truncate(share.priceNgn, 36)}
          </div>
        ) : null}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: "auto",
            paddingTop: 28,
          }}
        >
          {facts.map((fact) => (
            <div
              key={fact.label}
              style={{
                display: "flex",
                alignItems: "baseline",
                marginBottom: factRowGap,
                fontSize: factFontSize,
                lineHeight: 1.25,
              }}
            >
              <div
                style={{
                  width: 112,
                  display: "flex",
                  color: muted,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 1.1,
                  textTransform: "uppercase",
                }}
              >
                {truncate(fact.label, 16)}
              </div>
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  color: inkSoft,
                  fontWeight: 400,
                }}
              >
                {truncate(fact.value, 46)}
              </div>
            </div>
          ))}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 18,
              paddingTop: 20,
              borderTop: "1px solid rgba(26, 26, 46, 0.14)",
              color: muted,
              fontSize: 19,
            }}
          >
            <div style={{ display: "flex", fontWeight: 700, color: ink }}>
              kovadml.com
            </div>
            <div style={{ display: "flex" }}>Open in the Kova app</div>
          </div>
        </div>
      </div>
    </div>
  );
}

let fallbackBytes: Promise<Uint8Array<ArrayBuffer>> | null = null;

function readFallback(): Promise<Uint8Array<ArrayBuffer>> {
  fallbackBytes ??= readFile(join(process.cwd(), "public", "og.jpg")).then(
    (buffer) => {
      const copy = new Uint8Array(buffer.byteLength);
      copy.set(buffer);
      return copy;
    },
  );
  return fallbackBytes;
}

/**
 * Serve the static 1200x630 JPEG instead of redirecting, so crawlers always
 * receive a single successful image response even if OG rendering fails.
 */
export async function ogFallbackResponse(): Promise<Response> {
  try {
    const bytes = await readFallback();
    return new Response(new Blob([bytes], { type: "image/jpeg" }), {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Length": String(bytes.byteLength),
        "Cache-Control":
          "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000",
      },
    });
  } catch {
    return new Response("Open Graph image unavailable", { status: 500 });
  }
}
