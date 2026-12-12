import { Explorer } from "../features/explorer/Explorer";
import { Introduction } from "../sections/Introduction";
import { Cover } from "../sections/Cover";

export default function Home() {
  return (
    <main>
      <Cover />
      <Introduction />
      <Explorer />
    </main>
  );
}
