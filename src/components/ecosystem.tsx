"use client";

import { useEffect, useRef, useState } from "react";
import { Check, LockKeyhole, Plus, WalletCards, X } from "lucide-react";
import { motion } from "framer-motion";
import { products, type Product } from "@/data/site";
import { ProductVisual } from "./product-visuals";
import { Reveal } from "./reveal";

export function Ecosystem() {
  const [selected, setSelected] = useState<Product | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
    if (!selected && dialog.current?.open) dialog.current.close();
    if (!selected) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selected]);
  return (
    <section
      id="ecosystem"
      className="section-padding ecosystem-section"
      aria-labelledby="ecosystem-heading"
    >
      <div className="page-container">
        <Reveal className="section-intro">
          <div>
            <p className="eyebrow">THE AORBYTE ECOSYSTEM</p>
            <h2 id="ecosystem-heading">
              One ecosystem.
              <br />
              <span className="muted-heading">Endless possibilities.</span>
            </h2>
          </div>
          <p>
            Smart hardware meets thoughtful software. A connected family of
            products, built around the way we live, work and move.
          </p>
        </Reveal>
        <div className="product-grid">
          {products.slice(0, 3).map((product, index) => (
            <Reveal key={product.id} delay={index * 0.07}>
              <article className={`product-card product-${product.id}`}>
                <div className="product-text">
                  <p className="eyebrow">{product.category}</p>
                  <h3>{product.name}</h3>
                  <p className="product-headline">{product.headline}</p>
                </div>
                <ProductVisual id={product.id} />
                <div className="product-card-bottom">
                  <p>{product.description}</p>
                  <button
                    type="button"
                    className="product-detail-button"
                    aria-label={`Explore ${product.name}`}
                    onClick={() => setSelected(product)}
                  >
                    <span>Explore {product.name}</span>
                    <Plus size={19} />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="product-secondary-grid">
          {products.slice(3).map((product) => (
            <Reveal key={product.id}>
              <article className="secondary-product">
                <div className="secondary-icon">
                  {product.id === "awallet" ? (
                    <WalletCards size={25} />
                  ) : (
                    <LockKeyhole size={25} />
                  )}
                </div>
                <div className="secondary-product-copy">
                  <div className="secondary-title">
                    <h3>{product.name}</h3>
                    {product.id === "awallet" && (
                      <span className="stage-label">IN DEVELOPMENT</span>
                    )}
                  </div>
                  <p>{product.description}</p>
                  <button
                    type="button"
                    className="underlined-link"
                    onClick={() => setSelected(product)}
                  >
                    Discover{" "}
                    {product.id === "sekured" ? "smart access" : "Awallet"}
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="ecosystem-footnote">
          An evolving ecosystem. Product availability and deployment scope are
          confirmed with our team.
        </p>
      </div>
      <dialog
        ref={dialog}
        className="product-dialog"
        aria-labelledby="product-dialog-title"
        onCancel={() => setSelected(null)}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        {selected && (
          <motion.div
            className="product-dialog-inner"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button
              type="button"
              autoFocus
              className="dialog-close"
              aria-label="Close product details"
              onClick={() => setSelected(null)}
            >
              <X size={22} />
            </button>
            <p className="eyebrow">{selected.category}</p>
            <h2 id="product-dialog-title">{selected.name}</h2>
            <p className="dialog-headline">{selected.headline}</p>
            <p className="dialog-description">{selected.detail}</p>
            <ul className="feature-list">
              {selected.features.map((feature) => (
                <li key={feature}>
                  <Check size={18} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <p className="dialog-stage">{selected.stage}</p>
            <a
              href="#contact"
              className="button button-dark"
              onClick={() => setSelected(null)}
            >
              Discuss this solution
            </a>
          </motion.div>
        )}
      </dialog>
    </section>
  );
}
