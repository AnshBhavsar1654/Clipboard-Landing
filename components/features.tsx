import Image from "next/image";

export function Features() {
  return (
    <section className="section tour" id="features" aria-labelledby="features-title">
      <h2 className="tour-title" id="features-title">A closer look at ClipBoardSync.</h2>
      <article className="showcase">
        <div className="showcase-copy">
          <h3>Find what you copied.</h3>
          <p>Go back to a link, address or note without copying it again. Search up to 25 recent clips in the app and pin items you want to keep handy.</p>
          <dl className="shortcut-list">
            <div><dt>Search your clips</dt><dd><kbd>Ctrl</kbd><kbd>K</kbd></dd></div>
            <div><dt>Open quick paste from another app</dt><dd><kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>V</kbd></dd></div>
          </dl>
        </div>
        <figure className="tour-visual history-visual">
          <Image className="product-shot history-shot" src="/product/history.webp" alt="Windows clipboard history filtered by a search for north"
            width={1800} height={1020} sizes="(max-width: 760px) 90vw, 580px" />
          <Image className="product-shot quick-shot" src="/product/quick-paste.webp" alt="Quick-paste picker showing recent clips in a compact window"
            width={1120} height={760} sizes="(max-width: 760px) 58vw, 320px" />
          <figcaption>Searchable history and the quick-paste picker</figcaption>
        </figure>
      </article>
      <article className="showcase showcase-reverse">
        <div className="showcase-copy">
          <h3>More than text.</h3>
          <p>Send screenshots, photos and documents in either direction. Drag a file or folder onto the Windows app, or choose one in the phone browser and follow its upload progress.</p>
          <dl className="limit-list">
            <div><dt>Single file</dt><dd>Up to 2 GB</dd></div>
            <div><dt>Folder</dt><dd>Up to 1 GB</dd></div>
          </dl>
        </div>
        <figure className="tour-visual transfer-visual">
          <Image className="product-shot" src="/product/transfer.webp" alt="The phone browser showing a file upload in progress"
            width={700} height={744} sizes="(max-width: 760px) 83vw, 450px" />
          <figcaption>Uploading a document from the phone browser</figcaption>
        </figure>
      </article>
      <article className="showcase">
        <div className="showcase-copy">
          <h3>Two PCs can share a clipboard.</h3>
          <p>Run ClipBoardSync on both Windows computers. Pick a nearby PC or enter its address, then use the pairing code on that computer. Your clips and files can now travel both ways.</p>
          <p>The app keeps sharing from the Windows system tray when you close the main window.</p>
        </div>
        <figure className="tour-visual peer-visual">
          <Image className="product-shot" src="/product/pc-pairing.webp" alt="The Windows pairing dialog with Another computer selected"
            width={1280} height={1034} sizes="(max-width: 760px) 83vw, 550px" />
          <figcaption>The Windows pairing dialog</figcaption>
        </figure>
      </article>
    </section>
  );
}
