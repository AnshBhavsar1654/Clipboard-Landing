import Image from "next/image";
import { Desktop, DeviceMobile } from "@phosphor-icons/react/dist/ssr";

export function ProductDevices() {
  return (
    <div className="device-stage">
      <figure className="stage-desktop">
        <figcaption><a href="/product/desktop.webp" aria-label="View full Windows app screenshot"><Desktop size={17} aria-hidden="true" /> Windows app</a></figcaption>
        <Image src="/product/desktop.webp" alt="ClipBoardSync on Windows showing shared links, a file and pinned text in clipboard history"
          width={1800} height={1020} sizes="(max-width: 700px) 90vw, (max-width: 1000px) 68vw, 610px" preload />
      </figure>
      <figure className="stage-phone">
        <figcaption><a href="/product/phone.webp" aria-label="View full phone browser screenshot"><DeviceMobile size={17} aria-hidden="true" /> Phone browser</a></figcaption>
        <Image src="/product/phone.webp" alt="The paired phone browser showing the same shared clipboard items"
          width={780} height={1540} sizes="(max-width: 700px) 48vw, 200px" />
      </figure>
    </div>
  );
}
