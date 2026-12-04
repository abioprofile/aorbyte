import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateEnquiry,
  formatEnquiry,
  buildMailto,
  type Enquiry,
} from "../src/lib/enquiry.ts";

const valid: Enquiry = {
  name: "Ada Example",
  email: "ada@example.com",
  organisation: "",
  interest: "School solutions",
  message: "We would like to discuss attendance for our school.",
};

test("accepts a complete enquiry with no organisation", () => {
  assert.deepEqual(validateEnquiry(valid), {});
  assert.match(formatEnquiry(valid), /Organisation: Not specified/);
});
test("rejects whitespace-only fields and malformed email addresses", () => {
  const errors = validateEnquiry({
    ...valid,
    name: "   ",
    email: "invalid@",
    interest: "",
    message: "  ",
  });
  assert.deepEqual(Object.keys(errors).sort(), [
    "email",
    "interest",
    "message",
    "name",
  ]);
});
test("enforces the message size limit", () => {
  assert.equal(
    validateEnquiry({ ...valid, message: "x".repeat(2000) }).message,
    undefined,
  );
  assert.ok(validateEnquiry({ ...valid, message: "x".repeat(2001) }).message);
});
test("preserves Unicode and line breaks while trimming surrounding whitespace", () => {
  const text = formatEnquiry({
    ...valid,
    name: "  Adé Example  ",
    message: "  First line\nSecond line & more  ",
  });
  assert.match(text, /Name: Adé Example/);
  assert.ok(text.endsWith("First line\nSecond line & more"));
});
test("encodes draft fields so special characters cannot change mail parameters", () => {
  const data = {
    ...valid,
    message: "A&B? #test\ncc=someone@example.com",
    interest: "Identity & hardware",
  };
  const draft = new URL(buildMailto("team@example.com", data));
  assert.equal(
    draft.searchParams.get("subject"),
    "Aorbyte enquiry — Identity & hardware",
  );
  assert.equal(draft.searchParams.get("body"), formatEnquiry(data));
  assert.equal(draft.searchParams.get("cc"), null);
  assert.equal([...draft.searchParams.keys()].length, 2);
});
