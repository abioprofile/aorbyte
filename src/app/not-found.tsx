import { Brand } from "@/components/brand";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found-page">
      <a href="/" aria-label="Aorbyte home">
        <Brand />
      </a>
      <span className="eyebrow text-lime">404 / A MISSED CONNECTION</span>
      <h1>
        Let’s get you
        <br />
        back on track.
      </h1>
      <p>That page isn’t here. The rest of the ecosystem is one click away.</p>
      <a href="/" className="button button-lime">
        Back to Aorbyte
      </a>
    </main>
  );
}
