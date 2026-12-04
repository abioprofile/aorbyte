"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { solutions } from "@/data/site";
import { SolutionVisual } from "./product-visuals";
import { Reveal } from "./reveal";

export function Solutions() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = solutions[active];
  function handleKey(event: KeyboardEvent, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % solutions.length;
    else if (event.key === "ArrowLeft")
      next = (index + solutions.length - 1) % solutions.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = solutions.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }
  return (
    <section
      id="solutions"
      className="section-padding solutions-section"
      aria-labelledby="solutions-heading"
    >
      <div className="page-container">
        <Reveal className="section-intro">
          <div>
            <p className="eyebrow">MADE FOR YOUR EVERYDAY</p>
            <h2 id="solutions-heading">
              Real connections.
              <br />
              <span className="muted-heading">Real possibilities.</span>
            </h2>
          </div>
          <p>
            Different worlds. Shared technology. Find the Aorbyte solution that
            fits yours.
          </p>
        </Reveal>
        <div
          className="solution-tabs"
          role="tablist"
          aria-label="Explore solutions by audience"
        >
          {solutions.map((solution, index) => (
            <button
              type="button"
              role="tab"
              id={`tab-${solution.id}`}
              aria-controls="solution-panel"
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              key={solution.id}
              ref={(element) => {
                tabs.current[index] = element;
              }}
              onKeyDown={(event) => handleKey(event, index)}
              onClick={() => setActive(index)}
              className={active === index ? "active" : ""}
            >
              {solution.label}
            </button>
          ))}
        </div>
        <div
          className="solution-panel"
          role="tabpanel"
          tabIndex={0}
          id="solution-panel"
          aria-labelledby={`tab-${current.id}`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              className="solution-panel-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <div className="solution-copy">
                <p className="eyebrow">{current.eyebrow}</p>
                <h3>{current.title}</h3>
                <p>{current.description}</p>
                <ul className="feature-list">
                  {current.features.map((feature) => (
                    <li key={feature}>
                      <Check size={18} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="solution-product-label">{current.products}</div>
                <a
                  href={`#contact`}
                  className="button button-dark"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("aorbyte:interest", {
                        detail: current.enquiry,
                      }),
                    )
                  }
                >
                  Let’s make it happen
                </a>
              </div>
              <SolutionVisual type={current.id} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
