import type { Metadata } from "next";
import { Brand } from "@/components/brand";
import { Footer } from "@/components/footer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Website privacy",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <header className="simple-header">
        <div className="page-container flex items-center justify-between gap-5">
          <a href="/" aria-label="Aorbyte home">
            <Brand />
          </a>
          <a className="button button-outline" href="/">
            Back to home
          </a>
        </div>
      </header>
      <main id="main-content" className="legal-page page-container">
        <p className="eyebrow">WEBSITE INFORMATION</p>
        <h1>Website privacy.</h1>
        <p className="legal-intro">
          How this website handles your information.
        </p>
        <h2>The enquiry builder</h2>
        <p>
          The enquiry form prepares text in your browser. This website does not
          submit the form to a server or store it in a database, cookies or
          browser local storage. The information stays in the current page until
          you leave or reload it.
        </p>
        <h2>Copying and downloading</h2>
        <p>
          When you choose Copy, your enquiry is copied to your device’s
          clipboard. When you choose Download, a text file is saved to your
          device. You decide when and with whom to share it.
        </p>
        <h2>Email drafts</h2>
        <p>
          If an email contact is configured, the email button opens a prepared
          draft in your email app. Your email service processes information
          according to its own privacy practices. You must review and send the
          message yourself.
        </p>
        <h2>Cookies and analytics</h2>
        <p>
          The application does not include advertising trackers, analytics
          scripts or tracking cookies. Fonts and interface assets are served
          with the website. The hosting provider may process standard request
          information such as IP addresses and access logs to operate the
          service.
        </p>
        <h2>Product services</h2>
        <p>
          This page describes this informational website. Separate Aorbyte
          products, school systems, identity services and payment services may
          have their own terms and privacy notices. Review those before using a
          service.
        </p>
        <h2>Questions</h2>
        <p>
          {site.contactEmail ? (
            <>
              Contact{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>{" "}
              with questions about this website.
            </>
          ) : (
            <>
              You can prepare a question using our{" "}
              <a href="/#contact">enquiry builder</a> and share it with your
              Aorbyte contact.
            </>
          )}
        </p>
        <a href="/" className="button button-dark">
          Return to Aorbyte
        </a>
      </main>
      <Footer />
    </>
  );
}
