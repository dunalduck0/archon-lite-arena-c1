import assert from "node:assert/strict";
import test from "node:test";
import { slugify, wordCount } from "../src/text.js";

test("slugify lowercases and joins words with single dashes", () => {
  assert.equal(slugify("  Hello, World!  "), "hello-world");
  assert.equal(slugify("Archon--Lite v1.0"), "archon-lite-v1-0");
});

test("wordCount counts words separated by any whitespace", () => {
  assert.equal(wordCount("one two\tthree\nfour"), 4);
  assert.equal(wordCount("   "), 0);
});
