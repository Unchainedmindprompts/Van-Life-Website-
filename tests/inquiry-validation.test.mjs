import test from "node:test";
import assert from "node:assert/strict";
import { validateInquiry } from "../src/lib/inquiry-validation.ts";

test("accepts valid inquiry payloads", () => {
  const res = validateInquiry({
    name: "Mark Test",
    email: "buyer@example.com",
    topic: "comparison-request",
    message: "Could you compare the Grech Terreno against the Airstream Interstate 19X?",
    website: "",
  });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.data.name, "Mark Test");
    assert.equal(res.data.email, "buyer@example.com");
    assert.equal(res.data.topic, "comparison-request");
  }
});

test("rejects missing required fields and non-object payloads with 400", () => {
  for (const bad of [
    null,
    undefined,
    "string",
    [],
    {},
    { name: "", email: "buyer@example.com", message: "Valid length message here" },
    { name: "Jane", email: "not-an-email", message: "Valid length message here" },
    { name: "Jane", email: "jane@example.com", message: "Too short" },
  ]) {
    const res = validateInquiry(bad);
    assert.equal(res.ok, false);
    if (!res.ok) {
      assert.equal(res.status, 400);
    }
  }
});

test("rejects CRLF header injection, honeypot spam, unsafe URL schemes, and oversized payloads with 400", () => {
  const crlf = validateInquiry({
    name: "Jane\r\nBcc: attacker@evil.com",
    email: "jane@example.com",
    message: "Checking header injection protection.",
  });
  assert.equal(crlf.ok, false);
  if (!crlf.ok) assert.equal(crlf.status, 400);

  const honeypot = validateInquiry({
    name: "Bot",
    email: "bot@example.com",
    message: "Automated spam message submission.",
    website: "https://spam.example",
  });
  assert.equal(honeypot.ok, false);
  if (!honeypot.ok) assert.equal(honeypot.status, 400);

  const unsafeScheme = validateInquiry({
    name: "Tester",
    email: "tester@example.com",
    message: "Click javascript:alert(document.cookie) right now",
  });
  assert.equal(unsafeScheme.ok, false);
  if (!unsafeScheme.ok) assert.equal(unsafeScheme.status, 400);

  const oversized = validateInquiry({
    name: "Tester",
    email: "tester@example.com",
    message: "x".repeat(5000),
  });
  assert.equal(oversized.ok, false);
  if (!oversized.ok) assert.equal(oversized.status, 400);
});
