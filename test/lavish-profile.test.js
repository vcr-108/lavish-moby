import assert from "node:assert/strict";
import test from "node:test";

import { createChromeHtml, resolveLavishProfile } from "../src/server.js";

const SAMPLE_SESSION = {
  key: "0123456789abcdef",
  file: "/tmp/example.html",
  status: "open",
  chat: [],
  chat_ack_ids: [],
  chat_revision: 0,
  layout_warnings: [],
};

test("resolveLavishProfile defaults to moby and recognizes kunchen case-insensitively", () => {
  assert.equal(resolveLavishProfile(undefined), "moby");
  assert.equal(resolveLavishProfile(""), "moby");
  assert.equal(resolveLavishProfile("moby"), "moby");
  assert.equal(resolveLavishProfile("kunchen"), "kunchen");
  assert.equal(resolveLavishProfile(" KUNCHEN "), "kunchen");
  assert.equal(resolveLavishProfile("unknown"), "moby");
});

test("createChromeHtml renders Lavish Moby chrome in moby profile", () => {
  const html = createChromeHtml(SAMPLE_SESSION, {
    profile: "moby",
    initialOsColorScheme: "dark",
  });
  assert.match(html, /<title>Lavish Moby Editor<\/title>/);
  assert.match(html, /<body class="lavish lavish-moby layout-gate-active">/);
  assert.match(html, /<span class="brand-mark">Lavish Moby<\/span>/);
  assert.match(html, /"profile":"moby"/);
  assert.match(html, /"initialOsColorScheme":"dark"/);
});

test("createChromeHtml renders stock Kun chrome in kunchen profile", () => {
  const html = createChromeHtml(SAMPLE_SESSION, {
    profile: "kunchen",
    initialOsColorScheme: "dark",
  });
  assert.match(html, /<title>Lavish Editor<\/title>/);
  assert.match(html, /<body class="lavish layout-gate-active">/);
  assert.doesNotMatch(html, /lavish-moby/);
  assert.match(html, /<span class="brand-mark">Lavish<\/span>/);
  assert.match(html, /"profile":"kunchen"/);
  assert.match(html, /"initialOsColorScheme":null/);
});
