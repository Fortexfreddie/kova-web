import * as THREE from "three";

function canvasTexture(
  width: number,
  height: number,
  paint: (context: CanvasRenderingContext2D, width: number, height: number) => void,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) return new THREE.CanvasTexture(canvas);
  paint(context, width, height);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function grain(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  opacity: number,
) {
  const image = context.getImageData(0, 0, width, height);
  for (let i = 0; i < image.data.length; i += 4) {
    const value = (Math.random() - 0.5) * 255;
    image.data[i] = Math.min(255, Math.max(0, image.data[i] + value * opacity));
    image.data[i + 1] = Math.min(255, Math.max(0, image.data[i + 1] + value * opacity));
    image.data[i + 2] = Math.min(255, Math.max(0, image.data[i + 2] + value * opacity));
  }
  context.putImageData(image, 0, 0);
}

export function makeWoodTexture() {
  const texture = canvasTexture(768, 768, (context, width, height) => {
    context.fillStyle = "#b98d5d";
    context.fillRect(0, 0, width, height);

    const plankH = 96;
    for (let y = 0; y < height; y += plankH) {
      const tone = 0.94 + Math.random() * 0.09;
      context.fillStyle = `rgba(${Math.round(178 * tone)}, ${Math.round(
        132 * tone,
      )}, ${Math.round(86 * tone)}, 0.55)`;
      context.fillRect(0, y, width, plankH - 2);

      context.strokeStyle = "rgba(74, 48, 28, 0.33)";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(width, y);
      context.stroke();

      for (let i = 0; i < 15; i += 1) {
        context.strokeStyle = `rgba(82, 54, 32, ${0.04 + Math.random() * 0.08})`;
        context.lineWidth = 0.8;
        const offset = y + Math.random() * plankH;
        context.beginPath();
        context.moveTo(0, offset);
        context.bezierCurveTo(
          width * 0.3,
          offset + (Math.random() - 0.5) * 6,
          width * 0.7,
          offset + (Math.random() - 0.5) * 6,
          width,
          offset,
        );
        context.stroke();
      }
    }

    // Staggered plank joints.
    for (let row = 0; row < height / plankH; row += 1) {
      const y = row * plankH;
      const x = (row % 2 === 0 ? 0.34 : 0.68) * width;
      context.strokeStyle = "rgba(75, 49, 29, 0.25)";
      context.lineWidth = 1.5;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x, y + plankH);
      context.stroke();
    }

    grain(context, width, height, 0.045);
  });

  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.7, 1.7);
  return texture;
}

export function makeRugTexture() {
  const texture = canvasTexture(640, 420, (context, width, height) => {
    context.fillStyle = "#1d3a2a";
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "rgba(207, 185, 148, 0.82)";
    context.lineWidth = 6;
    context.strokeRect(18, 18, width - 36, height - 36);
    context.strokeStyle = "rgba(207, 185, 148, 0.32)";
    context.lineWidth = 1.5;
    context.strokeRect(32, 32, width - 64, height - 64);

    const step = 74;
    for (let y = 54; y < height - 40; y += step) {
      for (let x = 54; x < width - 40; x += step) {
        const offset = (Math.floor(y / step) % 2) * (step / 2);
        context.save();
        context.translate(x + offset, y);
        context.rotate(Math.PI / 4);
        context.strokeStyle = "rgba(143, 170, 132, 0.38)";
        context.lineWidth = 1.4;
        context.strokeRect(-18, -18, 36, 36);
        context.fillStyle = "rgba(207, 185, 148, 0.22)";
        context.fillRect(-4, -4, 8, 8);
        context.restore();
      }
    }

    grain(context, width, height, 0.035);
  });

  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

export function makePlasterTexture() {
  const texture = canvasTexture(512, 512, (context, width, height) => {
    context.fillStyle = "#dcd4c4";
    context.fillRect(0, 0, width, height);
    grain(context, width, height, 0.055);
  });

  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  return texture;
}

export function makePosterTexture() {
  return canvasTexture(640, 840, (context, width, height) => {
    context.fillStyle = "#efe9dc";
    context.fillRect(0, 0, width, height);

    context.fillStyle = "#0c1d14";
    context.fillRect(48, 48, width - 96, height - 96);

    // A simple architectural roofline.
    context.strokeStyle = "rgba(207, 185, 148, 0.62)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(112, 430);
    context.lineTo(320, 300);
    context.lineTo(528, 430);
    context.stroke();

    context.beginPath();
    context.moveTo(112, 430);
    context.lineTo(112, 556);
    context.lineTo(528, 556);
    context.lineTo(528, 430);
    context.stroke();

    context.fillStyle = "rgba(44, 155, 67, 0.85)";
    context.fillRect(300, 468, 40, 88);

    context.fillStyle = "#f3efe6";
    context.font = "700 42px Arial, sans-serif";
    context.textAlign = "center";
    context.fillText("Everything", width / 2, 132);
    context.fillStyle = "#8fd2a0";
    context.font = "700 42px Arial, sans-serif";
    context.fillText("you need,", width / 2, 182);
    context.fillStyle = "#f3efe6";
    context.font = "700 42px Arial, sans-serif";
    context.fillText("around campus.", width / 2, 232);

    context.fillStyle = "rgba(243, 239, 230, 0.5)";
    context.font = "600 16px Arial, sans-serif";
    context.fillText("Kova", width / 2, 736);

    grain(context, width, height, 0.035);
  });
}

export function makePlinthTexture() {
  return canvasTexture(1024, 128, (context, width, height) => {
    context.fillStyle = "#0b1a12";
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "rgba(207, 185, 148, 0.38)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(40, 28);
    context.lineTo(40, height - 28);
    context.stroke();

    context.fillStyle = "rgba(243, 239, 230, 0.86)";
    context.font = "700 28px Arial, sans-serif";
    context.textAlign = "left";
    context.fillText("Kova", 68, 58);

    context.fillStyle = "rgba(243, 239, 230, 0.5)";
    context.font = "18px Arial, sans-serif";
    context.fillText("Buy. Sell. Rent. List. Discover.", 68, 92);
  });
}
