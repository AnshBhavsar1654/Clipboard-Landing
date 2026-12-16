export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://clipsync.app"
).replace(/\/$/, "");

const officialRepo = "AnshBhavsar1654/Clipboard-Sync";
const configuredRepo = process.env.NEXT_PUBLIC_GITHUB_REPO ?? "";
export const GITHUB_REPO = /^[\w.-]+\/[\w.-]+$/.test(configuredRepo) ? configuredRepo : officialRepo;
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
export const RELEASES_URL = `${GITHUB_URL}/releases`;
export const ISSUES_URL = `${GITHUB_URL}/issues`;
export const WINDOWS_REQUIREMENTS = "Windows 10 or 11 · WebView2";
