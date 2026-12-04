"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, ChevronDown, Copy, Download, Mail, MapPin } from "lucide-react";
import { enquiryOptions, site } from "@/data/site";
import {
  buildMailto,
  formatEnquiry,
  validateEnquiry,
  type Enquiry,
  type EnquiryErrors,
} from "@/lib/enquiry";
import { Reveal } from "./reveal";

const blank: Enquiry = {
  name: "",
  email: "",
  organisation: "",
  interest: "",
  message: "",
};

export function Contact() {
  const [values, setValues] = useState<Enquiry>(blank);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [prepared, setPrepared] = useState<Enquiry | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    function interest(event: Event) {
      const detail: unknown = (event as CustomEvent).detail;
      if (typeof detail === "string" && enquiryOptions.includes(detail)) {
        setValues((previous) => ({ ...previous, interest: detail }));
        setPrepared(null);
      }
    }
    window.addEventListener("aorbyte:interest", interest);
    return () => window.removeEventListener("aorbyte:interest", interest);
  }, []);
  useEffect(() => {
    if (prepared) resultRef.current?.focus();
  }, [prepared]);

  function update(field: keyof Enquiry, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setPrepared(null);
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateEnquiry(values);
    setErrors(validation);
    const first = Object.keys(validation)[0];
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setCopyStatus("");
    setPrepared({ ...values });
  }
  async function copy() {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(formatEnquiry(prepared));
      setCopyStatus("Enquiry copied.");
    } catch {
      textRef.current?.focus();
      textRef.current?.select();
      setCopyStatus("Select and copy the enquiry text below.");
    }
  }
  function download() {
    if (!prepared) return;
    const blob = new Blob([formatEnquiry(prepared)], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "aorbyte-project-enquiry.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <section
      id="contact"
      className="contact-section section-padding"
      aria-labelledby="contact-heading"
    >
      <div className="page-container contact-grid">
        <Reveal className="contact-copy">
          <p className="eyebrow">LET’S BUILD WHAT’S NEXT</p>
          <h2 id="contact-heading">
            Your next move.
            <br />
            More connected.
          </h2>
          <p>
            Have a school to connect, a team to empower or an idea worth
            exploring? Start with a little about what you have in mind.
          </p>
          <div className="contact-location">
            <MapPin size={21} />
            <span>
              {site.location}
              <small>Local roots. Bigger possibilities.</small>
            </span>
          </div>
          {site.contactEmail && (
            <a className="contact-email" href={`mailto:${site.contactEmail}`}>
              <Mail size={20} />
              {site.contactEmail}
            </a>
          )}
          <div className="contact-note">
            <span className="note-line" />
            <p>
              For people, businesses and communities ready to make the
              connection.
            </p>
          </div>
        </Reveal>
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={submit} noValidate>
            <div className="form-row">
              <div className="field">
                <label htmlFor="contact-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  maxLength={100}
                  value={values.name}
                  onChange={(event) => update("name", event.target.value)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "error-name" : undefined}
                />
                {errors.name && (
                  <span id="error-name" className="field-error">
                    {errors.name}
                  </span>
                )}
              </div>
              <div className="field">
                <label htmlFor="contact-email">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  maxLength={254}
                  value={values.email}
                  onChange={(event) => update("email", event.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "error-email" : undefined}
                />
                {errors.email && (
                  <span id="error-email" className="field-error">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>
            <div className="field">
              <label htmlFor="contact-organisation">
                Organisation <span className="optional">(optional)</span>
              </label>
              <input
                id="contact-organisation"
                name="organisation"
                autoComplete="organization"
                placeholder="Your business, school or organisation"
                maxLength={160}
                value={values.organisation}
                onChange={(event) => update("organisation", event.target.value)}
                aria-invalid={!!errors.organisation}
                aria-describedby={
                  errors.organisation ? "error-organisation" : undefined
                }
              />
              {errors.organisation && (
                <span id="error-organisation" className="field-error">
                  {errors.organisation}
                </span>
              )}
            </div>
            <div className="field">
              <label htmlFor="contact-interest">
                I’m interested in <span aria-hidden="true">*</span>
              </label>
              <div className="select-wrapper">
                <select
                  id="contact-interest"
                  name="interest"
                  required
                  value={values.interest}
                  onChange={(event) => update("interest", event.target.value)}
                  aria-invalid={!!errors.interest}
                  aria-describedby={
                    errors.interest ? "error-interest" : undefined
                  }
                >
                  <option value="" disabled>
                    Select a solution
                  </option>
                  {enquiryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} aria-hidden="true" />
              </div>
              {errors.interest && (
                <span id="error-interest" className="field-error">
                  {errors.interest}
                </span>
              )}
            </div>
            <div className="field">
              <label htmlFor="contact-message">
                What do you have in mind? <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                maxLength={2000}
                placeholder="A little about your project, your goals and how we could help…"
                value={values.message}
                onChange={(event) => update("message", event.target.value)}
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message ? "error-message" : "message-limit"
                }
              />
              {errors.message && (
                <span id="error-message" className="field-error">
                  {errors.message}
                </span>
              )}
              <span id="message-limit" className="field-hint">
                {values.message.length.toLocaleString()} / 2,000 characters
              </span>
            </div>
            <button type="submit" className="button button-dark w-full">
              Prepare enquiry
            </button>
            <p className="form-disclosure">
              Create a brief to{" "}
              {site.contactEmail
                ? "send using your email app"
                : "copy or download and share with our team"}
              . Nothing is sent automatically.{" "}
              <a href="/privacy/">Website privacy</a>
            </p>
          </form>
          {prepared && (
            <div
              className="enquiry-result"
              ref={resultRef}
              tabIndex={-1}
              aria-label="Your prepared enquiry"
            >
              <div className="result-heading">
                <Check size={22} />
                <h3>Your enquiry is ready.</h3>
              </div>
              <p>
                Nothing has been sent.{" "}
                {site.contactEmail
                  ? "Open your email app to review and send it, or save a copy."
                  : "Copy or download your brief to share with the Aorbyte team."}
              </p>
              <textarea
                ref={textRef}
                readOnly
                rows={7}
                aria-label="Prepared project enquiry"
                value={formatEnquiry(prepared)}
              />
              <div className="result-actions">
                {site.contactEmail && (
                  <a
                    className="button button-dark"
                    href={buildMailto(site.contactEmail, prepared)}
                  >
                    <Mail size={17} />
                    Open email draft
                  </a>
                )}
                <button
                  type="button"
                  className="button button-white"
                  onClick={copy}
                >
                  <Copy size={16} />
                  Copy
                </button>
                <button
                  type="button"
                  className="button button-white"
                  onClick={download}
                >
                  <Download size={16} />
                  Download
                </button>
              </div>
              <p className="copy-status" role="status">
                {copyStatus}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
