import test from "node:test";
import assert from "node:assert/strict";
import {
  extractProblemError,
  toStarryProblemJson,
  validateInquiry,
} from "../src/lib/inquiry-validation.ts";
import {
  WEB3FORMS_ENDPOINT,
  WEB3FORMS_FROM_NAME,
  buildWeb3FormsPayload,
  isValidEmail,
} from "../src/lib/web3forms.ts";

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

test("buildWeb3FormsPayload formats browser-direct Web3Forms payload cleanly", () => {
  assert.equal(WEB3FORMS_ENDPOINT, "https://api.web3forms.com/submit");
  assert.equal(isValidEmail("buyer@example.com"), true);
  assert.equal(isValidEmail("bad\r\n@example.com"), false);
  assert.equal(isValidEmail(""), false);

  const payload = buildWeb3FormsPayload({
    accessKey: "test-key-123",
    subject: "Starry Van Quiz Match / Used Van Alert: Winnebago Revel",
    email: "buyer@example.com",
    fields: {
      top_match: "Winnebago Revel ($261,808+)",
      used_class_b_van_alert: "Yes",
    },
  });

  assert.equal(payload.access_key, "test-key-123");
  assert.equal(payload.from_name, WEB3FORMS_FROM_NAME);
  assert.equal(
    payload.subject,
    "Starry Van Quiz Match / Used Van Alert: Winnebago Revel"
  );
  assert.equal(payload.botcheck, "");
  assert.equal(payload.email, "buyer@example.com");
  assert.equal(payload.replyto, "buyer@example.com");
  assert.equal(payload.top_match, "Winnebago Revel ($261,808+)");
});

test("accepts builder-intro topic, normalizes legacy Builder Intro prefixes, and formats RFC 9457 problem payloads", () => {
  const intro = validateInquiry({
    name: "Alex Morgan",
    email: "alex@example.com",
    topic: "Builder Intro: Yozzy Overland",
    message: "Builder: Yozzy Overland (Post Falls, ID)\nInterest: 2026–2027 Custom Build Slot",
    website: "",
    via: "agent",
  });
  assert.equal(intro.ok, true);
  if (intro.ok) {
    assert.equal(intro.data.topic, "builder-intro");
    assert.equal(intro.data.via, "agent");
  }

  const badEmail = validateInquiry({
    name: "Alex",
    email: "invalid-email",
    topic: "builder-intro",
    message: "Interested in a Ford Transit AWD custom slot.",
  });
  assert.equal(badEmail.ok, false);
  if (!badEmail.ok) {
    assert.equal(badEmail.field, "email");
    const problem = toStarryProblemJson(
      badEmail.status,
      badEmail.error,
      badEmail.field,
      "/api/contact"
    );
    assert.equal(problem.ok, false);
    assert.equal(problem.status, 400);
    assert.equal(problem.detail, badEmail.error);
    assert.equal(problem.error, badEmail.error);
    assert.equal(problem.field, "email");
    assert.match(problem.type, /^https:\/\/starryvan\.com\/problems\//);
    assert.equal(extractProblemError(problem, "fallback"), badEmail.error);
  }

  for (const topic of ["listing-submission", "listing-inquiry"]) {
    const res = validateInquiry({
      name: "Chris Anderson",
      email: "chris@example.com",
      topic,
      message: "Submitting or inquiring about a verified StarryVan 30-point listing.",
    });
    assert.equal(res.ok, true);
    if (res.ok) {
      assert.equal(res.data.topic, topic);
    }
  }

  assert.equal(
    extractProblemError({ detail: "RFC 9457 detail message" }, "fallback"),
    "RFC 9457 detail message"
  );
  assert.equal(extractProblemError({}, "fallback"), "fallback");
  assert.equal(extractProblemError(null, "fallback"), "fallback");
});
