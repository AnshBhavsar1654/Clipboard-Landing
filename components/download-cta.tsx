import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { formatBytes, formatDate } from "@/lib/format";
import type { DownloadAsset, ReleaseInfo } from "@/lib/release";
import { ISSUES_URL, RELEASES_URL, WINDOWS_REQUIREMENTS } from "@/lib/site";

function DownloadRow({ title, description, asset }: {
  title: string;
  description: string;
  asset: DownloadAsset;
}) {
  return (
    <div className="download-row">
      <div>
        <h3>{title}</h3>
        <p>{description} <span className="download-size">{formatBytes(asset.size)}</span></p>
      </div>
      <a href={asset.url} className="button button-primary" aria-label={`Download ${title}, ${formatBytes(asset.size)}`}>
        <ArrowDown size={18} aria-hidden="true" /> Download
      </a>
      {asset.sha256 && (
        <details className="checksum">
          <summary>SHA-256 checksum</summary>
          <code>{asset.sha256}</code>
        </details>
      )}
    </div>
  );
}

export function DownloadCta({ release }: { release: ReleaseInfo | null }) {
  return (
    <section className="section downloads" id="download" aria-labelledby="download-title">
      <div className="download-heading">
        <h2 id="download-title">Download for Windows</h2>
        <p>{WINDOWS_REQUIREMENTS}</p>
      </div>
      <div className="download-options">
        {release && (
          <p className="release-meta"><span className="version">v{release.version}</span>
            {release.publishedAt && <time dateTime={release.publishedAt}>{formatDate(release.publishedAt)}</time>}
          </p>
        )}
        {release?.installer && <DownloadRow title="Windows installer" description="Recommended for most users." asset={release.installer} />}
        {release?.portable && <DownloadRow title="Portable version" description="Run the executable directly." asset={release.portable} />}
        {!release?.installer && !release?.portable && (
          <div className="download-fallback">
            <p>See GitHub for available Windows downloads.</p>
            <a className="button button-primary" href={RELEASES_URL}>Open GitHub Releases <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
        )}
        <nav className="download-links" aria-label="Download resources">
          <Link className="text-link" href="/changelog">Release notes</Link>
          <a className="text-link" href={RELEASES_URL}>Previous releases</a>
          <Link className="text-link" href="/install">Install & system requirements</Link>
          <a className="text-link" href={ISSUES_URL}>GitHub Issues</a>
        </nav>
      </div>
    </section>
  );
}
