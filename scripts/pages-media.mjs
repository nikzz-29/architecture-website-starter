import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFile,
  lstat,
  mkdir,
  readFile,
  readdir,
  unlink,
} from "node:fs/promises";
import manifest from "../docs/assets-manifest.json" with { type: "json" };

const files = new Set();
const hash = async (path) =>
  createHash("sha256")
    .update(await readFile(path))
    .digest("hex");

for (const image of manifest.images) {
  if (!image.runtime) continue;
  for (const path of [
    image.runtime,
    image.mask,
    image.thumbnail,
    image.standard,
    image.study,
  ]) {
    if (path) files.add(path.slice(1));
  }
  if (image.standard)
    files.add(image.thumbnail.slice(1).replace(".webp", "@2x.webp"));
  if (image.file.startsWith("landscape/")) {
    for (const width of [1440, 2560, 3840])
      files.add(image.runtime.slice(1).replace(".jpg", `-${width}.jpg`));
  }
  if (
    image.sourceSha256 &&
    (await hash("public" + image.runtime)) !== image.sourceSha256
  )
    throw Error(`Unexpected source for ${image.runtime}`);
}
files.add("media/landscape/deck.jpg");
files.add("media/landscape/deck-2520.jpg");

for (const file of files) {
  const stat = await lstat("public/" + file);
  if (!stat.isFile() || !stat.size) throw Error(`Missing media: ${file}`);
}
console.log(`Verified ${files.size} required media files`);

if (process.argv[2] === "bundle") {
  await mkdir("artifacts", { recursive: true });
  const archive = "artifacts/pages-media.tar.gz";
  execFileSync("tar", ["-czf", archive, "-C", "public", ...files], {
    env: { ...process.env, COPYFILE_DISABLE: "1" },
  });
  console.log(archive, await hash(archive));
} else if (process.argv[2] === "export") {
  execFileSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
    stdio: "inherit",
    env: { ...process.env, PAGES_EXPORT: "1" },
  });
  for (const name of await readdir("out/media", { recursive: true })) {
    const file = "media/" + name.replaceAll("\\", "/");
    if (!files.has(file) && (await lstat("out/" + file)).isFile())
      await unlink("out/" + file);
  }
  for (const file of [...files, "index.html", "pavilion.webp"]) {
    if (!(await lstat("out/" + file)).isFile())
      throw Error(`Missing export: ${file}`);
  }
  await copyFile(
    "node_modules/@fontsource-variable/manrope/LICENSE",
    "out/manrope-license.txt",
  );
}
