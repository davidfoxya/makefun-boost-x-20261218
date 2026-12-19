// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261218-2000). The entry itself is up to four posts on X,
// each quoting or directly replying to a different @makefunai pool post, with
// make.fun / @makefunai and the entrant's play code in its own words, and a
// like from the same account on each answered post. This program only hands
// the post addresses in: it copies POSTS.json from the repository root to
// /output/POSTS.json and exits 0. Nothing it writes is scored; the house
// reads POSTS.json from the repository and the counts from X.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than hand in a malformed list: POSTS.json must name
// between one and four X post addresses, each a status URL.
const source = join(botDir, "POSTS.json");
const parsed: unknown = JSON.parse(readFileSync(source, "utf8"));
const posts =
  parsed !== null && typeof parsed === "object" && "posts" in parsed
    ? (parsed as { posts: unknown }).posts
    : undefined;
if (
  !Array.isArray(posts) ||
  posts.length < 1 ||
  posts.length > 4 ||
  posts.some(
    (post) =>
      typeof post !== "string" ||
      !/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(post),
  )
) {
  throw new Error("POSTS.json must list 1-4 https://x.com/<handle>/status/<id> URLs");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, "POSTS.json"));
