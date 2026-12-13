// Entry program for the make.fun X-boost bounty
// boost-x-daily-20261213-2000.
//
// The entry itself is four public posts on X, each one quoting a
// different @makefunai pool post. Their addresses live in POSTS.json
// beside this file. All this program has to do is hand that file to
// the grader: read POSTS.json from the repository directory, check
// that it names between one and four post addresses, and copy it
// byte for byte into the output directory. It runs twice and must
// write the same bytes both times, so nothing here depends on the
// clock, the network, or anything outside the repository.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(repoDir, "POSTS.json"));
const parsed = JSON.parse(raw.toString("utf8"));

if (!Array.isArray(parsed.posts)) {
  throw new Error("POSTS.json must hold a posts list");
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must name between 1 and 4 posts");
}

// Every address must be an X status address, all four from the one
// account that made the posts, and no post named twice.
const addressShape =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const handles = new Set<string>();
const ids = new Set<string>();
for (const post of parsed.posts) {
  const match = typeof post === "string" ? post.match(addressShape) : null;
  if (!match) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
  handles.add(match[3].toLowerCase());
  if (ids.has(match[4])) {
    throw new Error(`post named twice: ${post}`);
  }
  ids.add(match[4]);
}
if (handles.size !== 1) {
  throw new Error("all posts must come from one X account");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);

// The copy the grader reads must be the repository file itself,
// byte for byte, on both runs.
const copied = readFileSync(join(outDir, "POSTS.json"));
if (!copied.equals(raw)) {
  throw new Error("copied POSTS.json differs from the repository file");
}

console.log(
  `copied POSTS.json with ${parsed.posts.length} post(s) ` +
    `from @${[...handles][0]}`,
);
