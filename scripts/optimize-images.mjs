import sharp from "sharp";
import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const source = path.join(root, "assets", "images");
const output = path.join(root, "public", "assets", "images");
const brand = path.join(root, "public", "brand");

const jobs = [
  { file: "student_experience_room.jpg", name: "room-a", widths: [480, 800, 1200], ratio: 4 / 3 },
  { file: "apartment_lodge.jpg", name: "room-b", widths: [480, 800, 1200], ratio: 4 / 3 },
  { file: "nigerian_student_room.jpg", name: "room-c", widths: [480, 800], ratio: 3 / 4 },
  { file: "hero_student.jpg", name: "campus-student", widths: [720, 1100, 1500], ratio: 4 / 5 },
  { file: "student_community.jpg", name: "community", widths: [720, 1100], ratio: 4 / 3 },
];

await mkdir(output, { recursive: true });
await mkdir(brand, { recursive: true });

for (const job of jobs) {
  for (const width of job.widths) {
    const height = Math.round(width / job.ratio);
    await sharp(path.join(source, job.file))
      .rotate()
      .resize(width, height, { fit: "cover", position: "attention" })
      .webp({ quality: 82, effort: 5 })
      .toFile(path.join(output, `${job.name}-${width}.webp`));
  }
  console.log(`optimised ${job.name}`);
}

await copyFile(
  path.join(root, "..", "kova-mobile-app", "assets", "icons", "ic_verified_blue.svg"),
  path.join(brand, "verified-blue.svg"),
);
await copyFile(
  path.join(root, "..", "kova-mobile-app", "assets", "icons", "ic_verified_gold.svg"),
  path.join(brand, "verified-gold.svg"),
);

// App icon from the Kova storefront mark.
const icon = path.join(source, "favicon.png");

await sharp(icon).resize(512, 512, { fit: "contain" }).png().toFile(path.join(root, "app", "icon.png"));
await sharp(icon).resize(180, 180, { fit: "contain" }).png().toFile(path.join(root, "app", "apple-icon.png"));

console.log("brand assets ready");
