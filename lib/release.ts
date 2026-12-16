import { GITHUB_REPO, RELEASES_URL } from "@/lib/site";

type GitHubAsset = {
  name: string;
  size: number;
  browser_download_url: string;
  digest?: string | null;
  state?: string;
};

type GitHubRelease = {
  tag_name: string;
  name: string | null;
  body: string | null;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubAsset[];
};

export type DownloadAsset = {
  url: string;
  size: number;
  sha256: string | null;
};

export type ReleaseInfo = {
  version: string;
  name: string;
  url: string;
  publishedAt: string | null;
  notes: string;
  installer: DownloadAsset | null;
  portable: DownloadAsset | null;
};

function findAsset(assets: GitHubAsset[], pattern: RegExp): DownloadAsset | null {
  const asset = assets.find(({ name, size, state, browser_download_url }) =>
    pattern.test(name) && size > 0 && state === "uploaded" &&
    browser_download_url?.toLowerCase().startsWith(`${RELEASES_URL}/download/`.toLowerCase()),
  );
  if (!asset) return null;

  return {
    url: asset.browser_download_url,
    size: asset.size,
    sha256: /^sha256:[a-f\d]{64}$/i.test(asset.digest ?? "") ? asset.digest!.slice(7) : null,
  };
}

function readRelease(data: GitHubRelease): ReleaseInfo | null {
  if (!data?.tag_name?.trim() || data.draft || data.prerelease) return null;
  const version = data.tag_name.replace(/^v(?=\d)/i, "");
  const assets = Array.isArray(data.assets) ? data.assets : [];

  return {
    version,
    name: data.name?.trim() || `ClipBoardSync ${version}`,
    url: `${RELEASES_URL}/tag/${encodeURIComponent(data.tag_name)}`,
    publishedAt: data.published_at && Number.isFinite(Date.parse(data.published_at)) ? data.published_at : null,
    notes: data.body?.replace(/<!--[\s\S]*?-->/g, "").trim() ?? "",
    installer: findAsset(assets, /^ClipBoardSync-Setup-[\w.+-]+\.exe$/i),
    portable: findAsset(assets, /^ClipBoardSync\.exe$/i),
  };
}

async function fetchReleases<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases${path}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    return response.ok ? await response.json() as T : null;
  } catch {
    return null;
  }
}

export async function getRelease(): Promise<ReleaseInfo | null> {
  const data = await fetchReleases<GitHubRelease>("/latest");
  return data ? readRelease(data) : null;
}

export async function getChangelog(): Promise<ReleaseInfo[]> {
  const data = await fetchReleases<GitHubRelease[]>("?per_page=10");
  return Array.isArray(data) ? data.flatMap((release) => readRelease(release) ?? []) : [];
}
