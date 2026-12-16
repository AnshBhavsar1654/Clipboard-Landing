import Link from "next/link";
import { ArrowDown, List } from "@phosphor-icons/react/dist/ssr";
import { Logo } from "@/components/logo";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { GITHUB_URL } from "@/lib/site";

function NavLinks() {
  return (
    <>
      <Link href="/#features">Features</Link>
      <Link href="/#how-it-works">How it works</Link>
      <a href={GITHUB_URL}>GitHub</a>
    </>
  );
}

export function Nav() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" aria-label="ClipBoardSync home"><Logo /></Link>
        <nav className="desktop-nav" aria-label="Main navigation"><NavLinks /></nav>
        <div className="header-actions">
          <ThemeToggle />
          <Link className="button button-outline nav-download" href="/#download">
            Download <ArrowDown size={15} aria-hidden="true" />
          </Link>
          <MobileMenu icon={<List size={22} aria-hidden="true" />}><NavLinks /></MobileMenu>
        </div>
      </div>
    </header>
  );
}
