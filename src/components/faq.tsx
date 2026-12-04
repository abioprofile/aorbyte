import { Plus } from "lucide-react";
import { faqs } from "@/data/site";
import { Reveal } from "./reveal";

export function Faq() {
  return (
    <section
      className="section-padding faq-section"
      aria-labelledby="faq-heading"
    >
      <div className="page-container faq-grid">
        <Reveal>
          <p className="eyebrow">A LITTLE MORE CLARITY</p>
          <h2 id="faq-heading">
            Good questions.
            <br />
            <span className="muted-heading">Straight answers.</span>
          </h2>
          <p className="faq-caption">
            Curious about the technology, the products or where we’re headed?
            Start here.
          </p>
        </Reveal>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details className="faq-item" name="aorbyte-faq" key={faq.question}>
              <summary>
                {faq.question}
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
