import sharp from "sharp";
import { pavilion } from "../../graphics/pavilion";
export const dynamic = "force-static";

export async function GET() {
  const width = 1800,
    height = 900;
  const pixels = Buffer.alloc(width * height * 3);
  const { origins, colors } = pavilion(65536);
  for (let i = 0; i < 65536; i++) {
    const scale = width / (origins[i * 4 + 2] ?? 1);
    const x = width / 2 + (origins[i * 4] ?? 0) * scale,
      y = height / 2 - (origins[i * 4 + 1] ?? 0) * scale;
    for (let a = Math.floor(x) - 1; a <= x + 2; a++)
      for (let b = Math.floor(y) - 1; b <= y + 2; b++) {
        if (a < 0 || b < 0 || a >= width || b >= height) continue;
        const glow = Math.exp(-((x - a) ** 2 + (y - b) ** 2) * 1.25);
        for (let k = 0; k < 3; k++) {
          const index = (b * width + a) * 3 + k;
          pixels[index] = Math.min(
            239,
            (pixels[index] ?? 0) + glow * 210 * (colors[i * 3 + k] ?? 0),
          );
        }
      }
  }
  const data = await sharp(pixels, { raw: { width, height, channels: 3 } })
    .webp({ quality: 93 })
    .toBuffer();
  return new Response(new Uint8Array(data), {
    headers: { "Content-Type": "image/webp" },
  });
}
