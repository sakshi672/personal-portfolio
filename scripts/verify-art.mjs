import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

async function contactSheet(folder, names, width, height, columns, output) {
  const tiles = await Promise.all(names.map(async name => {
    const data = await readFile(join(process.cwd(), "public/art", folder, `${name}.svg`));
    const metadata = await sharp(data).metadata();
    if (metadata.format !== "svg") throw new Error(`Invalid SVG: ${folder}/${name}`);
    return sharp(data).resize(width, height, { fit: "contain", background: "#f7f6f2" }).png().toBuffer();
  }));
  const rows = Math.ceil(tiles.length / columns);
  const sheet = await sharp({ create: { width: columns * width, height: rows * height, channels: 4, background: "#f7f6f2" } }).composite(tiles.map((input, i) => ({ input, left: (i % columns) * width, top: Math.floor(i / columns) * height }))).png().toBuffer();
  await writeFile(output, sheet);
  console.log(`${folder}: ${tiles.length} valid SVGs; contact sheet ${output}`);
}

const outputDir = join(process.cwd(), "out", "art-review");
await mkdir(outputDir, { recursive: true });
for (const [folder, width, height, columns] of [["wordmarks", 300, 132, 3], ["posters", 180, 270, 6]]) {
  const names = (await readdir(join(process.cwd(), "public/art", folder))).filter(name => name.endsWith(".svg")).map(name => name.slice(0, -4)).sort();
  if (names.length !== 30) throw new Error(`Expected 30 ${folder}, found ${names.length}`);
  await contactSheet(folder, names, width, height, columns, join(outputDir, `${folder}-contact.png`));
}
