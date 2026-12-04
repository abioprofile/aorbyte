import {
  CircuitBoard,
  Fingerprint,
  Globe2,
  Nfc,
  Radio,
  Sparkles,
} from "lucide-react";
import { BrandMark } from "./brand";
import { Reveal } from "./reveal";

export function HowItWorks() {
  return (
    <section
      className="how-section section-padding"
      aria-labelledby="how-heading"
    >
      <div className="page-container">
        <Reveal className="section-intro">
          <div>
            <p className="eyebrow">THE POWER OF A SIMPLE TAP</p>
            <h2 id="how-heading">
              Less friction.
              <br />
              More connection.
            </h2>
          </div>
          <p>
            From the card in your hand to the possibilities ahead. Hardware and
            software, working together.
          </p>
        </Reveal>
        <div className="how-grid">
          {[
            {
              Icon: Nfc,
              title: "Find your format.",
              text: "A card, a wearable, a keychain. Choose the hardware that fits the way you move.",
            },
            {
              Icon: Fingerprint,
              title: "Connect your world.",
              text: "Link your hardware to a digital identity or a solution configured for your organisation.",
            },
            {
              Icon: Radio,
              title: "Make the connection.",
              text: "Tap a compatible device or reader. Share a profile, record attendance or access a configured space.",
            },
          ].map(({ Icon, title, text }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <article className="how-item">
                <div className="how-icon">
                  <Icon size={28} strokeWidth={1.4} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Vision() {
  return (
    <section
      id="vision"
      className="vision-section section-padding"
      aria-labelledby="vision-heading"
    >
      <div className="page-container vision-grid">
        <Reveal className="vision-copy">
          <p className="eyebrow text-lime">OUR ROOTS. OUR REASON.</p>
          <h2 id="vision-heading">
            Built here.
            <br />
            For what’s next.
          </h2>
          <p className="vision-lead">
            Africa’s connected future should be built by people who understand
            it.
          </p>
          <p>
            We’re starting with the things that matter every day: how we
            identify ourselves, enter our spaces, show up to learn and pay for
            what we need.
          </p>
          <p>
            Our long-term vision is bigger: chips designed and manufactured in
            Nigeria. Every solution we build, every deployment and every lesson
            takes us a step closer.
          </p>
          <a href="#contact" className="button button-lime">
            Build with us
          </a>
        </Reveal>
        <Reveal className="vision-art">
          <div className="circuit-grid" />
          <div className="chip-scene">
            <div className="chip-outer">
              <div className="chip-inner">
                <BrandMark />
                <strong>aorbyte</strong>
                <span>DESIGNED FOR POSSIBILITY</span>
              </div>
            </div>
            <div className="chip-trace trace-one" />
            <div className="chip-trace trace-two" />
            <div className="chip-trace trace-three" />
          </div>
          <div className="vision-art-caption">
            <span>LAGOS, NIGERIA</span>
            <span>LOCAL ROOTS. OPEN HORIZONS.</span>
          </div>
        </Reveal>
      </div>
      <div className="page-container vision-principles">
        <div>
          <Globe2 />
          <span>African-first thinking</span>
        </div>
        <div>
          <CircuitBoard />
          <span>Hardware + software</span>
        </div>
        <div>
          <Sparkles />
          <span>Long-term ambition</span>
        </div>
      </div>
    </section>
  );
}
