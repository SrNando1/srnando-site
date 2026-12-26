#!/usr/bin/env node
// Manage the Plane Insane review wall (planeinsane-reviews-data.js).
//
//   node tools/reviews.js add "Ana" 5 "Great little game!"          add a review (date = today)
//   node tools/reviews.js add "Ana" 5 "Great little game!" 2026-12-20
//   node tools/reviews.js add                                        add, asking for each field
//   node tools/reviews.js list                                       list the reviews, numbered
//   node tools/reviews.js remove 2                                   remove review number 2
//
// After changing the file, deploy the site as usual.
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const FILE = path.join(__dirname, "..", "planeinsane-reviews-data.js");
const HEAD = "// Reviews shown on the Plane Insane page. Managed with: node tools/reviews.js\nwindow.PI_REVIEWS = ";
const MAX_NAME = 30;
const MAX_TEXT = 400;

function load() {
  if (!fs.existsSync(FILE)) return [];
  const src = fs.readFileSync(FILE, "utf8");
  const start = src.indexOf("[");
  const end = src.lastIndexOf("]");
  return start >= 0 && end > start ? JSON.parse(src.slice(start, end + 1)) : [];
}
function save(list) {
  fs.writeFileSync(FILE, HEAD + JSON.stringify(list, null, 2) + ";\n", "utf8");
}
function today() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
function ask(rl, q) {
  return new Promise((res) => rl.question(q, (a) => res(a)));
}
function fail(msg) {
  console.error("Error: " + msg);
  process.exit(1);
}

async function add(args) {
  let [name, rating, review, date] = args;
  if (!name || !rating || !review) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    name = name || (await ask(rl, "Name or nickname: "));
    rating = rating || (await ask(rl, "Rating (1-5): "));
    review = review || (await ask(rl, "Review: "));
    rl.close();
  }
  name = (name || "").trim();
  review = (review || "").trim();
  date = (date || today()).trim();
  const stars = parseInt(rating, 10);
  if (name.length < 2) fail("the name needs at least 2 characters.");
  if (name.length > MAX_NAME) fail("the name has " + name.length + " characters (max " + MAX_NAME + ").");
  if (!(stars >= 1 && stars <= 5)) fail("the rating must be a number from 1 to 5.");
  if (review.length < 10) fail("the review needs at least 10 characters.");
  if (review.length > MAX_TEXT) fail("the review has " + review.length + " characters (max " + MAX_TEXT + ").");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(new Date(date))) fail("the date must look like 2026-12-20.");

  const list = load();
  list.push({ name: name, rating: stars, review: review, date: date });
  save(list);
  console.log("Added review #" + list.length + " by " + name + " (" + stars + "/5). Now deploy the site to publish it.");
}

function list() {
  const items = load();
  if (!items.length) return console.log("There are no reviews yet.");
  items.forEach((it, i) => {
    console.log("#" + (i + 1) + "  " + it.name + "  " + "★".repeat(it.rating) + "☆".repeat(5 - it.rating) + "  (" + it.date + ")");
    console.log("    " + it.review);
  });
}

function remove(args) {
  const n = parseInt(args[0], 10);
  const items = load();
  if (!n || n < 1 || n > items.length) fail("give a number between 1 and " + items.length + " (see: list).");
  const [gone] = items.splice(n - 1, 1);
  save(items);
  console.log("Removed #" + n + " by " + gone.name + ". Now deploy the site.");
}

const [cmd, ...rest] = process.argv.slice(2);
(async function () {
  try {
    if (cmd === "add") await add(rest);
    else if (cmd === "list") list();
    else if (cmd === "remove") remove(rest);
    else console.log('Usage:\n  node tools/reviews.js add ["Name" <1-5> "Review" [YYYY-MM-DD]]\n  node tools/reviews.js list\n  node tools/reviews.js remove <number>');
  } catch (e) {
    fail(e.message);
  }
})();
