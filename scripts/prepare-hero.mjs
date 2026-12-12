import { createHash } from "node:crypto";
import { mkdir, readFile } from "node:fs/promises";
import sharp from "sharp";
import manifest from "../docs/assets-manifest.json" with { type: "json" };

const original = await readFile("assets/originals/exteriors/hero.png");
if (
  createHash("sha256").update(original).digest("hex") !== manifest.heroSha256
) {
  throw new Error(
    "Restore the approved 1672 × 941 hero.png before preparing the cover.",
  );
}

const outline =
  "M269 230.7H555.6V216L552 211V203.3H1014V211L1010 221V239L996 277.3H1308V285H1305V307L1228 368V434H1256L1292 411H1353V417H1351V434H1460V442H1456V472L1352 488V726H323V550H326V518L262 504V484H259V476H360V362H366V325L273 262V241L269 238Z";
const mask = Buffer.from(
  `<svg width="1672" height="941" xmlns="http://www.w3.org/2000/svg"><path fill="white" d="${outline}"/></svg>`,
);

await mkdir("public/media", { recursive: true });
await sharp(original)
  .webp({ quality: 95, effort: 6, smartSubsample: true })
  .toFile("public/media/cover.webp");
await sharp(mask).png({ palette: true }).toFile("public/media/facade.png");
