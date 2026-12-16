import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { TransferDemo } from "@/components/transfer-demo";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { Privacy } from "@/components/privacy";
import { Faq } from "@/components/faq";
import { DownloadCta } from "@/components/download-cta";
import { Footer } from "@/components/footer";
import { FAQS } from "@/lib/faqs";
import { getRelease } from "@/lib/release";

const faqSchema = {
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

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="wrap">
        <Hero release={release} />
        <TransferDemo />
        <Features />
        <HowItWorks />
        <Privacy />
        <Faq />
        <DownloadCta release={release} />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
