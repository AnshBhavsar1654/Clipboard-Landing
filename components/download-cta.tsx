import { Check, DownloadSimple, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { formatBytes, formatDate } from "@/lib/format";
import type { ReleaseInfo } from "@/lib/release";
import { Reveal } from "@/components/anim";

interface DownloadCtaProps {
  release: ReleaseInfo;
  githubRepo?: string;
}

const REASSURANCE = ["Free, no account, no ads", "Portable version if you prefer not to install", "Uninstall from Windows Settings any time"];

export function DownloadCta({ release, githubRepo }: DownloadCtaProps) {
  const details = [
    `Version ${release.version}`,
    release.size ? formatBytes(release.size) : null,
    release.publishedAt ? `Released ${formatDate(release.publishedAt)}` : null,
    "Windows 10 and 11",
  ].filter(Boolean);

  return (
    <section id="download" aria-labelledby="download-title" className="scroll-mt-24 px-4 pb-20 sm:px-6 sm:pb-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="shadow-card rounded-3xl border border-border bg-surface px-6 py-16 text-center sm:px-16 sm:py-20">
            <h2 id="download-title" className="heading-4 mx-auto max-w-2xl text-text sm:heading-2">
              Share your first clip
              <br />
              in a minute
            </h2>
            <p className="body-3 mx-auto mt-4 max-w-xl text-text-secondary sm:body-7">
              Install it, scan the code with your phone and start copying.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4">
              {release.url ? (
                <a href={release.url} className="btn btn-primary button-md shadow-card">
                  <DownloadSimple size={18} weight="bold" aria-hidden="true" />
                  Download for Windows
                </a>
              ) : (
                <span
                  role="link"
                  aria-disabled="true"
                  className="btn button-md cursor-not-allowed bg-surface-overlay text-text-faint active:scale-100"
                >
                  <DownloadSimple size={18} weight="bold" aria-hidden="true" />
                  Download coming soon
                </span>
              )}

              <p className="caption-2 text-text-faint">{details.join(" · ")}</p>

              <ul className="mt-4 flex flex-col items-center gap-2 sm:flex-row sm:gap-6">
                {REASSURANCE.map((r) => (
                  <li key={r} className="caption-1 flex items-center gap-2 text-text-secondary">
                    <Check size={14} weight="bold" className="text-success" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>

              {githubRepo && (
                <a
                  href={`https://github.com/${githubRepo}`}
                  target="_blank"
                  rel="noreferrer"
                  className="caption-1 mt-2 inline-flex items-center gap-2 rounded-lg px-2 py-1 text-text-secondary transition-colors hover:text-text"
                >
                  <GithubLogo size={16} aria-hidden="true" />
                  View releases on GitHub
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
