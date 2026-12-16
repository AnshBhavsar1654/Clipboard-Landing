import { ArrowsLeftRight, Desktop, Devices, Warning, WifiHigh } from "@phosphor-icons/react/dist/ssr";

export function Privacy() {
  return (
    <section className="section privacy-section" id="privacy" aria-labelledby="privacy-title">
      <div className="section-intro">
        <h2 id="privacy-title">Your data takes the shortest route.</h2>
        <p>Your PC sends clipboard data directly over your local network. Sharing works without internet access and needs no cloud server or user account.</p>
      </div>
      <figure className="network">
        <div><Desktop size={33} aria-hidden="true" /><span>Windows PC</span></div>
        <ArrowsLeftRight size={25} aria-hidden="true" />
        <div><WifiHigh size={33} aria-hidden="true" /><span>Local network</span></div>
        <ArrowsLeftRight size={25} aria-hidden="true" />
        <div><Devices size={33} aria-hidden="true" /><span>Phone or PC</span></div>
        <figcaption>Paired devices send and receive through the same local network.</figcaption>
      </figure>
      <div className="privacy-detail">
        <div>
          <h3>What stays on the PC</h3>
          <p>History and paired-device records live on your computer. Remove a paired device in Settings. ClipBoardSync skips clips flagged private by supported applications by default. An unmarked password may still be shared.</p>
        </div>
        <aside className="security-note">
          <Warning size={22} aria-hidden="true" />
          <div><h3>Use a trusted private network</h3>
            <p>Pairing controls which devices can join. Current traffic over the local network is unencrypted.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
