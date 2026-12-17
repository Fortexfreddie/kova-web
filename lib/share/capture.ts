import type { ResolvedPostShare } from "@/lib/share/data";

export const CAPTURE_MESSAGE = "I'm interested in this.";

export type CapturedListing = {
  blob: Blob;
  file: File;
  url: string;
  note: string | null;
};

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const timeout = window.setTimeout(() => {
      image.src = "";
      reject(new Error("The listing photo took too long to load. Please try again."));
    }, 15000);
    image.onload = () => { window.clearTimeout(timeout); resolve(image); };
    image.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error("This photo couldn’t be captured. Try another photo or retry."));
    };
    image.src = src;
  });
}

function rounded(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius = 18) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
}

function ellipsis(ctx: CanvasRenderingContext2D, text: string, width: number): string {
  let value = text.trimEnd();
  while (value && ctx.measureText(`${value}…`).width > width) value = value.slice(0, -1);
  return `${value}…`;
}

function lines(ctx: CanvasRenderingContext2D, text: string, width: number, limit: number): string[] {
  const result: string[] = [];
  let line = "";
  // Splitting oversized words as well keeps URLs and long titles inside the card.
  for (const word of text.replace(/\s+/g, " ").trim().split(" ")) {
    if (ctx.measureText(line ? `${line} ${word}` : word).width <= width) {
      line = line ? `${line} ${word}` : word;
      continue;
    }
    if (line) result.push(line);
    line = "";
    for (const character of word) {
      if (line && ctx.measureText(line + character).width > width) {
        result.push(line);
        line = "";
      }
      line += character;
    }
  }
  if (line) result.push(line);
  if (result.length > limit) {
    return [...result.slice(0, limit - 1), ellipsis(ctx, result[limit - 1], width)];
  }
  return result;
}

function write(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, width: number, lineHeight: number, limit: number) {
  const wrapped = lines(ctx, value, width, limit);
  for (const line of wrapped) {
    ctx.fillText(line, x, y);
    y += lineHeight;
  }
  return y;
}

async function captureMedia(post: ResolvedPostShare): Promise<{
  source: CanvasImageSource | null;
  width: number;
  height: number;
  note: string | null;
}> {
  const gallery = document.querySelector(`[data-capture-post="${CSS.escape(post.id)}"]`);
  const active = gallery?.querySelector<HTMLImageElement | HTMLVideoElement>("[data-capture-media]");
  const activeUrl = active?.currentSrc || active?.src;
  const belongsToPost = post.media.some((item) => item.url === activeUrl);
  let note: string | null = null;

  if (active instanceof HTMLVideoElement && belongsToPost) {
    if (active.readyState >= 2 && active.videoWidth > 0) {
      try {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, 1600 / Math.max(active.videoWidth, active.videoHeight));
        canvas.width = Math.round(active.videoWidth * scale);
        canvas.height = Math.round(active.videoHeight * scale);
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.drawImage(active, 0, 0, canvas.width, canvas.height);
          // Verify origin cleanliness before this frame can taint the final PNG.
          ctx.getImageData(0, 0, 1, 1);
          return { source: canvas, width: canvas.width, height: canvas.height, note };
        }
      } catch {
        // A genuine uploaded photo is the only permitted video fallback.
      }
    }
    note = "The current video frame wasn’t available, so the card uses the listing photo.";
  }

  const photo = active instanceof HTMLImageElement && belongsToPost
    ? activeUrl
    : post.media.find((item) => item.type === "image")?.url;
  if (!photo) {
    return { source: null, width: 0, height: 0, note: post.videoCount > 0 ? "No video frame was available. The card includes the listing details without a photo." : null };
  }
  const image = await loadImage(`/api/share-media/?src=${encodeURIComponent(photo)}`);
  return { source: image, width: image.naturalWidth, height: image.naturalHeight, note };
}

/** Draw the export, not a screenshot of the page. Its preview uses these exact bytes. */
export async function captureListingCard(post: ResolvedPostShare): Promise<CapturedListing> {
  await document.fonts.load('700 32px "Nunito Sans Variable"');
  const [media, logo] = await Promise.all([
    captureMedia(post),
    loadImage("/brand/kova-logo-main.svg"),
  ]);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 2048;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Your browser couldn’t create the card. Please try another browser.");

  const ink = "#1a1a2e";
  const muted = "#6e6981";
  const forest = "#0c4317";
  const font = (weight: number, size: number) => `${weight} ${size}px "Nunito Sans Variable", "Nunito Sans", sans-serif`;
  const portrait = media.source !== null && media.height > media.width * 1.15;
  const x = 78;
  const contentWidth = 924;
  ctx.textBaseline = "top";

  ctx.drawImage(logo, x, 75, 180, 180 * logo.naturalHeight / logo.naturalWidth);
  ctx.font = font(700, 17);
  ctx.fillStyle = muted;
  ctx.textAlign = "right";
  ctx.fillText(post.postType === "PROPERTY" ? "PROPERTY ON KOVA" : "FOUND ON KOVA", 1002, 88);
  ctx.textAlign = "left";

  const top = 162;
  const mediaBox = portrait ? { x, y: top, width: 418, height: 566 } : { x, y: top, width: contentWidth, height: 500 };
  if (media.source) {
    const scale = Math.min(mediaBox.width / media.width, mediaBox.height / media.height);
    const width = media.width * scale;
    const height = media.height * scale;
    const left = mediaBox.x + (mediaBox.width - width) / 2;
    const imageTop = mediaBox.y + (mediaBox.height - height) / 2;
    ctx.save();
    rounded(ctx, left, imageTop, width, height, 22);
    ctx.clip();
    ctx.drawImage(media.source, left, imageTop, width, height);
    ctx.restore();
  } else {
    rounded(ctx, mediaBox.x, mediaBox.y, mediaBox.width, mediaBox.height, 22);
    ctx.fillStyle = "#f7f8f9";
    ctx.fill();
    ctx.drawImage(logo, 420, 330, 240, 55);
    ctx.font = font(600, 22);
    ctx.fillStyle = muted;
    ctx.textAlign = "center";
    ctx.fillText(post.videoCount > 0 ? "Video listing" : "Listing on Kova", 540, 420);
    ctx.textAlign = "left";
  }

  const textX = portrait ? 544 : x;
  const textWidth = portrait ? 458 : contentWidth;
  let cursor = portrait ? top + 14 : 708;
  ctx.fillStyle = "#098d4d";
  ctx.font = font(700, 19);
  cursor = write(ctx, post.category || post.eyebrow, textX, cursor, textWidth, 27, 2) + 19;
  ctx.fillStyle = ink;
  ctx.font = font(800, portrait ? 40 : 43);
  cursor = write(ctx, post.title, textX, cursor, textWidth, portrait ? 49 : 52, portrait ? 4 : 2) + 18;
  if (post.price) {
    ctx.fillStyle = forest;
    ctx.font = font(800, portrait ? 34 : 39);
    cursor = write(ctx, post.price, textX, cursor, textWidth, 44, 2) + 18;
  }
  ctx.fillStyle = muted;
  ctx.font = font(500, 23);
  cursor = write(ctx, [post.listingType, post.location].filter(Boolean).join(" · "), textX, cursor, textWidth, 33, 3);
  if (post.condition) {
    ctx.font = font(700, 21);
    ctx.fillStyle = ink;
    cursor = write(ctx, post.condition, textX, cursor + 20, textWidth, 30, 2);
  }
  if (post.postType === "PRODUCT" && post.quantity !== null && post.quantity <= 0) {
    ctx.font = font(700, 21);
    ctx.fillStyle = muted;
    cursor = write(ctx, "Currently unavailable", textX, cursor + 12, textWidth, 30, 1);
  }

  cursor = portrait ? Math.max(784, cursor + 36) : Math.max(1000, cursor + 32);
  ctx.fillStyle = ink;
  ctx.font = font(700, 21);
  ctx.fillText("ABOUT THIS LISTING", x, cursor);
  cursor += 40;
  ctx.font = font(400, 25);
  ctx.fillStyle = muted;
  if (post.description) cursor = write(ctx, post.description, x, cursor, contentWidth, 37, portrait ? 4 : 2);
  else cursor += 12;

  if (post.fees.length > 0) {
    cursor += 24;
    const width = (contentWidth - 24) / post.fees.length;
    post.fees.forEach((fee, index) => {
      const left = x + index * (width + 12);
      rounded(ctx, left, cursor, width, 85, 12);
      ctx.fillStyle = "#f7f8f9";
      ctx.fill();
      ctx.fillStyle = muted;
      ctx.font = font(500, 18);
      ctx.fillText(fee.label, left + 18, cursor + 16);
      ctx.fillStyle = ink;
      ctx.font = font(800, 25);
      const label = ctx.measureText(fee.value).width <= width - 36 ? fee.value : ellipsis(ctx, fee.value, width - 36);
      ctx.fillText(label, left + 18, cursor + 44);
    });
    cursor += 85;
  }

  const footerY = Math.max(1200, cursor + 56);
  ctx.strokeStyle = "#e5e7eb";
  ctx.beginPath();
  ctx.moveTo(x, footerY);
  ctx.lineTo(1002, footerY);
  ctx.stroke();
  ctx.fillStyle = forest;
  ctx.font = font(800, 24);
  ctx.fillText("View this listing on Kova", x, footerY + 24);
  ctx.fillStyle = muted;
  ctx.font = font(500, 20);
  write(ctx, post.canonicalUrl, x, footerY + 65, contentWidth, 28, 2);
  ctx.fillStyle = "#2c9b43";
  rounded(ctx, x, footerY + 130, 64, 4, 2);
  ctx.fill();

  // Size the finished card to its content so long titles/fees never hit the link.
  const output = document.createElement("canvas");
  output.width = 1080;
  output.height = footerY + 210;
  const outputCtx = output.getContext("2d");
  if (!outputCtx) throw new Error("Couldn’t prepare the card.");
  outputCtx.fillStyle = "#f7f8f9";
  outputCtx.fillRect(0, 0, output.width, output.height);
  rounded(outputCtx, 30, 30, 1020, output.height - 60, 28);
  outputCtx.fillStyle = "#ffffff";
  outputCtx.fill();
  outputCtx.lineWidth = 1.5;
  outputCtx.strokeStyle = "#e5e7eb";
  outputCtx.stroke();
  outputCtx.drawImage(canvas, 0, 0);
  const blob = await new Promise<Blob>((resolve, reject) => {
    output.toBlob((value) => value ? resolve(value) : reject(new Error("Couldn’t export the card. Please try again.")), "image/png");
  });
  const slug = post.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "listing";
  return {
    blob,
    file: new File([blob], `kova-${slug}.png`, { type: "image/png" }),
    url: URL.createObjectURL(blob),
    note: media.note,
  };
}

export function whatsappShareUrl(url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(`${CAPTURE_MESSAGE}\n${url}`)}`;
}

export function supportsFileShare(file: File): boolean {
  try {
    return typeof navigator.share === "function"
      && typeof navigator.canShare === "function"
      && navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export async function copyCapture(blob: Blob): Promise<void> {
  if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined") {
    throw new Error("Image copying isn’t supported here. Save the PNG and attach it in WhatsApp instead.");
  }
  await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
}
