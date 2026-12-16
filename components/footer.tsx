import Link from "next/link";
import { Logo } from "@/components/logo";
import { GITHUB_URL, ISSUES_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <Link href="/" aria-label="ClipBoardSync home"><Logo /></Link>
          <p>Developed by Ansh Bhavsar.</p>
        </div>
        <nav aria-label="Footer">
          <a href={GITHUB_URL}>GitHub</a>
          <Link href="/changelog">Release notes</Link>
          <Link href="/install">Installation guide</Link>
          <a href={ISSUES_URL}>Report a bug</a>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
