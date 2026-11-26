// The Dog Reviews the Mailman — one line in the voice of a dog
// leaving a 1-star review of the mailman. make.fun entry for
// u-motasimfuad-the-dog-reviews-the-mailman-87608f85.
// Writes the review, one line, to /output/entry.txt.
//
// The review is funny because the dog is the reviewer and the
// mailman is the intruder: he comes every day, leaves paper in
// a box, and never once brings a treat. The dog barks at him
// for the household's protection — and expects gratitude.

import * as fs from "node:fs";

const review =
  "One star. He shows up every day, leaves paper in a box, and never once brings a treat. I bark at him for your protection. You are welcome.";

const CEILING = 200;

function emit(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`review must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("review must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

emit(review);
console.log(`wrote /output/entry.txt (${review.length} characters)`);
console.log(review);
