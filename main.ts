// Boost X entry for the round closing 03:00 on 22 Dec 2026 (Asia/Bangkok).
// POSTS.json holds the four quote posts; running this prints them in order.
// Node 22, standard library only, nothing to install.

import { readFileSync } from "node:fs";

const data = JSON.parse(
  readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"),
) as { posts: string[] };

if (!Array.isArray(data.posts) || data.posts.length === 0) {
  console.error("No posts in POSTS.json yet");
  process.exit(1);
}

console.log(`Boost X entry (round 20/12): ${data.posts.length} post(s)`);
data.posts.forEach((url, i) => console.log(`${i + 1}. ${url}`));
