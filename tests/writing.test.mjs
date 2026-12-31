import assert from "node:assert/strict";
import { test } from "node:test";
import { WRITING_LINKS_FROM, formatDate, newestFirst, readingMinutes, showWritingLinks } from "../lib/writing.ts";

const post = (slug, date) => ({ slug, title: slug, date, summary: "" });

test("posts are listed newest first, without changing the list given", () => {
  const listed = [post("b", "2027-02-10"), post("c", "2027-03-09"), post("a", "2027-01-13")];
  assert.deepEqual(newestFirst(listed).map((p) => p.slug), ["c", "b", "a"]);
  assert.deepEqual(listed.map((p) => p.slug), ["b", "c", "a"]);
});

test("reading time is words over 200, rounded up", () => {
  const words = (n) => Array(n).fill("word").join(" ");
  assert.equal(readingMinutes(words(1)), 1);
  assert.equal(readingMinutes(words(200)), 1);
  assert.equal(readingMinutes(words(201)), 2);
  assert.equal(readingMinutes(words(800)), 4);
});

test("Markdown marks on their own aren't words", () => {
  const marks = "## - * > --- ".repeat(100);
  assert.equal(readingMinutes(`${marks}${Array(200).fill("word").join("\n\n")}`), 1);
});

test("links to Writing appear at three posts", () => {
  assert.equal(WRITING_LINKS_FROM, 3);
  assert.equal(showWritingLinks([]), false);
  assert.equal(showWritingLinks([1, 2]), false);
  assert.equal(showWritingLinks([1, 2, 3]), true);
});

test("a date reads the same in every time zone", () => {
  assert.equal(formatDate("2027-03-09"), "March 9, 2027");
  assert.equal(formatDate("2027-01-01"), "January 1, 2027");
});
