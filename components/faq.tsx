import { Plus } from "@phosphor-icons/react/dist/ssr";
import { FAQS } from "@/lib/faqs";

export function Faq() {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently asked questions</h2>
      <div className="faq-list">
        {FAQS.map((item) => (
          <details key={item.q}>
            <summary>{item.q}<Plus size={19} aria-hidden="true" /></summary>
            <p>{item.a}{ "url" in item && <> <a className="text-link" href={item.url}>Open GitHub Issues</a></>}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
