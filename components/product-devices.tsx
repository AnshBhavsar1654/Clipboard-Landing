import Image from "next/image";
import { ArrowsLeftRight, Desktop, DeviceMobile } from "@phosphor-icons/react/dist/ssr";

export function ProductDevices() {
  return (
    <figure className="device-stage">
      <div className="stage-screens">
        <Image className="stage-desktop" src="/product/desktop.webp"
          alt="ClipBoardSync on Windows showing shared links, a file and pinned text in clipboard history"
          width={1800} height={1020} sizes="(max-width: 700px) 82vw, (max-width: 900px) 75vw, 570px" preload />
        <Image className="stage-phone" src="/product/phone.webp"
          alt="The paired phone browser showing the same shared clipboard items"
          width={780} height={1540} sizes="(max-width: 700px) 32vw, (max-width: 900px) 25vw, 185px" />
      </div>
      <figcaption className="stage-captions">
        <a href="/product/desktop.webp" aria-label="View full Windows app screenshot">
          <Desktop size={17} aria-hidden="true" /> Windows app
        </a>
        <span className="stage-connector" aria-hidden="true"><ArrowsLeftRight size={18} /></span>
        <a href="/product/phone.webp" aria-label="View full phone browser screenshot">
          <DeviceMobile size={17} aria-hidden="true" /> Phone browser
        </a>
      </figcaption>
    </figure>
  );
}
