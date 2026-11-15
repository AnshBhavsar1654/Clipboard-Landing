import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { Features } from "@/components/features";
import { TaglineReveal } from "@/components/tagline-reveal";
import { HowItWorks } from "@/components/how-it-works";
import { TwoComputers } from "@/components/two-computers";
import { Privacy } from "@/components/privacy";
import { Faq } from "@/components/faq";
import { DownloadCta } from "@/components/download-cta";
import { Footer } from "@/components/footer";
import { FAQS } from "@/lib/faqs";
import { getRelease } from "@/lib/release";
import { GITHUB_REPO } from "@/lib/site";

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default async function Home() {
  const release = await getRelease();
  const githubRepo = GITHUB_REPO || undefined;

  return (
    <>
      <Nav downloadUrl={release.url} />
      <main id="main">
        <Hero downloadUrl={release.url} />
        <Problem />
        <Features />
        <TaglineReveal />
        <HowItWorks />
        <TwoComputers />
        <Privacy />
        <Faq />
        <DownloadCta release={release} githubRepo={githubRepo} />
      </main>
      <Footer githubRepo={githubRepo} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
