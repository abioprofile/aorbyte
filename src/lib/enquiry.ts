export type Enquiry = {
  name: string;
  email: string;
  organisation: string;
  interest: string;
  message: string;
};
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

export function validateEnquiry(data: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (data.name.trim().length < 2)
    errors.name = "Please enter your name (at least 2 characters).";
  if (data.name.length > 100)
    errors.name = "Please keep your name under 100 characters.";
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) ||
    data.email.length > 254
  )
    errors.email = "Please enter a valid email address.";
  if (data.organisation.length > 160)
    errors.organisation =
      "Please keep the organisation name under 160 characters.";
  if (!data.interest.trim())
    errors.interest = "Please choose an area of interest.";
  if (data.message.trim().length < 10)
    errors.message = "Tell us a little more (at least 10 characters).";
  if (data.message.length > 2000)
    errors.message = "Please keep your message under 2,000 characters.";
  return errors;
}

export function formatEnquiry(data: Enquiry): string {
  return [
    "AORBYTE — PROJECT ENQUIRY",
    "",
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Organisation: ${data.organisation.trim() || "Not specified"}`,
    `Interest: ${data.interest}`,
    "",
    data.message.trim(),
  ].join("\n");
}

export function buildMailto(recipient: string, data: Enquiry): string {
  return `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(`Aorbyte enquiry — ${data.interest}`)}&body=${encodeURIComponent(formatEnquiry(data))}`;
}
