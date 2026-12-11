import { test } from "node:test";
import assert from "node:assert/strict";
import { allowedHost, isGranted, safePage, safeReferrer } from "../lib/analytics-policy";

test("only exact HTTPS production hostnames are eligible", () => {
  assert.equal(allowedHost("ragwartech.com", "https:"), true);
  assert.equal(allowedHost("www.ragwartech.com", "https:"), true);
  for (const host of ["localhost", "ragwartech.netlify.app", "ragwartech.com.evil.test", "preview.ragwartech.com"]) {
    assert.equal(allowedHost(host, "https:"), false);
  }
  assert.equal(allowedHost("ragwartech.com", "http:"), false);
});
test("consent must be explicit and GPC overrides it", () => {
  for (const value of [null, "", "denied", "true"]) assert.equal(isGranted(value, false), false);
  assert.equal(isGranted("granted", false), true);
  assert.equal(isGranted("granted", true), false);
});
test("only approved routes and coarse article paths are sent", () => {
  assert.equal(safePage("/"), "/");
  assert.equal(safePage("/demo/"), "/demo");
  assert.equal(safePage("/capabilities/governance"), "/capabilities/governance");
  assert.equal(safePage("/articles/person@example.test"), "/articles/detail");
  for (const path of ["/private", "/capabilities/unknown", "/?email=x", "/articles/a/b", "/demo#secret"]) assert.equal(safePage(path), null);
});
test("referrer strips path, query, credentials and fragment", () => {
  assert.equal(safeReferrer("https://user:secret@example.test/private?email=x#secret"), "https://example.test/");
  assert.equal(safeReferrer("javascript:alert(1)"), "");
  assert.equal(safeReferrer(""), "");
});
