import type { Metadata } from "next";
import { DocumentLayout } from "@/components/document-layout";
import { formatDate } from "@/lib/format";
import { getChangelog } from "@/lib/release";
import { RELEASES_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Changelog",
  description: "ClipBoardSync versions and release notes from GitHub.",
  alternates: { canonical: "/changelog" },
  openGraph: { url: "/changelog" },
};

function ReleaseNotes({ notes }: { notes: string }) {
  if (!notes) return <p>GitHub has no notes for this release.</p>;
  return notes.split(/\r?\n\s*\r?\n/).map((block, index) => {
    const lines = block.trim().split(/\r?\n/);
    if (lines.every((line) => /^[-*] /.test(line))) {
      return <ul key={index}>{lines.map((line, item) => <li key={item}>{line.slice(2)}</li>)}</ul>;
    }
    const text = lines[0].replace(/^#{1,6}\s+/, "");
    if (lines.length === 1 && (/^#/.test(lines[0]) || ["What's new", "Improvements", "Fixes", "Notes"].includes(text))) {
      return <h3 key={index}>{text}</h3>;
    }
    return <p key={index}>{block}</p>;
  });
}

export default async function ChangelogPage() {
  const releases = await getChangelog();

  return (
    <DocumentLayout title="Changelog">
      <p><a className="text-link" href={RELEASES_URL}>All releases on GitHub</a></p>
      {releases.length === 0 && <p>Release notes are currently unavailable here. Visit GitHub for the release archive.</p>}
      {releases.map((release) => (
        <article key={release.url}>
          <h2>{release.name}</h2>
          <p className="release-meta">
            {release.publishedAt && <time dateTime={release.publishedAt}>{formatDate(release.publishedAt)}</time>}
            <a className="text-link" href={release.url}>View v{release.version} on GitHub</a>
          </p>
          <ReleaseNotes notes={release.notes} />
        </article>
      ))}
    </DocumentLayout>
  );
}
