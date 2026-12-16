import Image from "next/image";
import Link from "next/link";

export function HowItWorks() {
  return (
    <section className="section setup" id="how-it-works" aria-labelledby="setup-title">
      <div className="section-intro">
        <h2 id="setup-title">Pair your phone.</h2>
        <Link className="text-link" href="/install">Read the installation guide</Link>
      </div>
      <div className="setup-body">
        <ol className="setup-steps">
          <li>
            <span className="step-number" aria-hidden="true">01</span>
            <h3>Run it on Windows</h3>
            <p>Download ClipBoardSync and launch it on your PC. Join the same network on both devices.</p>
          </li>
          <li>
            <span className="step-number" aria-hidden="true">02</span>
            <h3>Scan the pairing code</h3>
            <p>Choose <strong>Connect device</strong> in the Windows app. Scan the QR code with your phone’s camera and open the link.</p>
          </li>
          <li>
            <span className="step-number" aria-hidden="true">03</span>
            <h3>Start sharing</h3>
            <p>Copy on Windows and tap <strong>Copy</strong> in your phone’s browser, or send something back to your PC.</p>
          </li>
        </ol>
        <figure className="setup-capture">
          <Image className="product-shot" src="/product/pairing.webp" alt="Phone pairing dialog in the Windows app with the example QR code and PIN obscured"
            width={1280} height={1104} sizes="(max-width: 760px) 85vw, 365px" />
          <figcaption>The QR code is hidden in this screenshot. Scan the one shown in your own app.</figcaption>
        </figure>
      </div>
    </section>
  );
}
