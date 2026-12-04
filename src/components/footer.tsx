import { Brand } from "./brand";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div>
            <a href="/#top" aria-label="Aorbyte home">
              <Brand />
            </a>
            <p>One tap. A connected Africa.</p>
          </div>
          <nav aria-label="Footer navigation">
            <a href="/#ecosystem">Ecosystem</a>
            <a href="/#solutions">Solutions</a>
            <a href="/#vision">Our vision</a>
            <a href="/#contact">Let’s talk</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {site.name}.
          </p>
          <span>Built with Africa in mind.</span>
          <a href="/privacy/">Website privacy</a>
        </div>
      </div>
    </footer>
  );
}
