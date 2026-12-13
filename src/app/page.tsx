import { Chapters } from "../sections/Chapters";
import { Study } from "../features/study/Study";
import { Explorer } from "../features/explorer/Explorer";
import { Gallery } from "../features/gallery/Gallery";
import { Garden } from "../sections/Garden";
import { Closing } from "../sections/Closing";
import { Introduction } from "../sections/Introduction";
import { Opening } from "../sections/Opening";
import { Cover } from "../sections/Cover";

export default function Home() {
  return (
    <>
      <main id="top">
        <Chapters />
        <Opening>
          <Cover />
          <Introduction />
        </Opening>
        <Explorer />
        <Gallery />
        <Garden />
        <Study />
      </main>
      <Closing />
    </>
  );
}
