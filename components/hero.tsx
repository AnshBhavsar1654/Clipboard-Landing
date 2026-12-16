import { ArrowDown, GithubLogo, WindowsLogo } from "@phosphor-icons/react/dist/ssr";
import { ProductDevices } from "@/components/product-devices";
import type { ReleaseInfo } from "@/lib/release";
import { GITHUB_URL } from "@/lib/site";

export function Hero({ release }: { release: ReleaseInfo | null }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <h1 id="hero-heading">Your clipboard.<br className="hero-break" /> Across your devices.</h1>
        <p className="hero-description">
          Share text, links, photos and files between your Windows PC and phone over your own Wi-Fi.
          No cloud, account or phone app required.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#download">
            <ArrowDown size={18} aria-hidden="true" /> Download for Windows
          </a>
          <a className="text-link quiet-link" href={GITHUB_URL}>
            <GithubLogo size={19} aria-hidden="true" /> View on GitHub
          </a>
        </div>
        <p className="hero-spec">
          <WindowsLogo size={17} aria-hidden="true" /> Windows 10 and 11
          {release && <span className="version">v{release.version}</span>}
        </p>
      </div>
      <ProductDevices />
    </section>
  );
}
