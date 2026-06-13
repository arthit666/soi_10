import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const imagesDir = path.join(process.cwd(), "public/images");

const maxWidths = {
  hero: 960,
  about: 560,
  contact: 320,
  experience: 560,
  gallery: 400,
};

function getMaxWidth(filename) {
  if (filename.startsWith("hero.")) return maxWidths.hero;
  if (filename.startsWith("about.")) return maxWidths.about;
  if (filename.startsWith("contact.")) return maxWidths.contact;
  if (filename.startsWith("experience-")) return maxWidths.experience;
  if (filename.startsWith("gallery-")) return maxWidths.gallery;
  return 1200;
}

async function optimizeFile(filename) {
  const inputPath = path.join(imagesDir, filename);
  const before = (await stat(inputPath)).size;
  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const maxWidth = getMaxWidth(filename);
  const targetWidth = Math.min(metadata.width ?? maxWidth, maxWidth);

  const optimized = image
    .rotate()
    .resize({
      width: targetWidth,
      withoutEnlargement: true,
      fit: "inside",
    })
    .webp({ quality: 65, effort: 6 });

  const tempPath = path.join(imagesDir, `.tmp-${filename}`);
  await optimized.toFile(tempPath);
  const after = (await stat(tempPath)).size;

  await sharp(tempPath).toFile(inputPath);
  const { unlink } = await import("node:fs/promises");
  await unlink(tempPath);

  return { filename, before, after, width: targetWidth };
}

async function createVariant(filename, width) {
  const ext = path.extname(filename);
  const base = filename.slice(0, -ext.length);
  const variantName = `${base}-${width}w${ext}`;
  const inputPath = path.join(imagesDir, filename);
  const outputPath = path.join(imagesDir, variantName);

  await sharp(inputPath)
    .rotate()
    .resize({ width, withoutEnlargement: true, fit: "inside" })
    .webp({ quality: 62, effort: 6 })
    .toFile(outputPath);

  const size = (await stat(outputPath)).size;
  return { variantName, size };
}

async function main() {
  const files = (await readdir(imagesDir)).filter(
    (file) => file.endsWith(".webp") && !/-\d+w\.webp$/.test(file),
  );

  let saved = 0;
  const results = [];

  for (const file of files) {
    const result = await optimizeFile(file);
    saved += result.before - result.after;
    results.push(result);
  }

  if (files.includes("hero.webp")) {
    await createVariant("hero.webp", 480);
    await createVariant("hero.webp", 640);
  }

  console.log("Optimized images:");
  for (const { filename, before, after, width } of results) {
    console.log(
      `  ${filename}: ${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB (${width}px)`,
    );
  }
  console.log(`Total saved: ${Math.round(saved / 1024)}KB`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
