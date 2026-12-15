import { images } from "../../docs/assets-manifest.json";
import { basePath } from "./basePath";

export function imageSet(name: string, widths: readonly number[]) {
  const native = images.find(
    (image) => image.file.split("/").pop() === name + ".jpg",
  )?.width;
  return [...new Set([...widths, ...(native ? [native] : [])])]
    .sort((a, b) => a - b)
    .map(
      (width) =>
        `${basePath}/media/${width === native ? "landscape/" + name + ".jpg" : "delivery/" + name + "-" + width + ".webp"} ${width}w`,
    )
    .join(", ");
}
