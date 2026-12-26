#!/usr/bin/env node
// Manage the Plane Insane idea wall (planeinsane-ideas-data.js).
//
//   node tools/ideas.js add "Ana" "A map of Japan with Mount Fuji."   add an idea (date = today)
//   node tools/ideas.js add "Ana" "..." 2026-12-20                     add with a given date
//   node tools/ideas.js add                                            add, asking for each field
//   node tools/ideas.js list                                           list the ideas, numbered
//   node tools/ideas.js remove 2                                       remove idea number 2
//
// After changing the file, deploy the site as usual.
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const FILE = path.join(__dirname, "..", "planeinsane-ideas-data.js");
const HEAD = "// Ideas shown on the Plane Insane idea wall. Managed with: node tools/ideas.js\nwindow.PI_IDEAS = ";
const MAX_NAME = 30;
const MAX_IDEA = 500;

function load() {
  if (!fs.existsSync(FILE)) return [];
  const src = fs.readFileSync(FILE, "utf8");
  const start = src.indexOf("[");
  const end = src.lastIndexOf("]");
  const data = start >= 0 && end > start ? JSON.parse(src.slice(start, end + 1)) : [];
  if (!Array.isArray(data)) throw new Error("planeinsane-ideas-data.js must contain a list.");
  return data;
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
  let [name, idea, date] = args;
  if (!name || !idea) {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    name = name || (await ask(rl, "Name or nickname: "));
    idea = idea || (await ask(rl, "Idea: "));
    rl.close();
  }
  name = (name || "").trim();
  idea = (idea || "").trim();
  date = (date || today()).trim();
  if (name.length < 2) fail("the name needs at least 2 characters.");
  if (name.length > MAX_NAME) fail("the name has " + name.length + " characters (max " + MAX_NAME + ").");
  if (idea.length < 10) fail("the idea needs at least 10 characters.");
  if (idea.length > MAX_IDEA) fail("the idea has " + idea.length + " characters (max " + MAX_IDEA + ").");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || isNaN(new Date(date))) fail("the date must look like 2026-12-20.");

  const list = load();
  list.push({ name: name, idea: idea, date: date });
  save(list);
  console.log("Added idea #" + list.length + " by " + name + ". Now deploy the site to publish it.");
}

function list() {
  const items = load();
  if (!items.length) return console.log("The wall is empty.");
  items.forEach((it, i) => {
    console.log("#" + (i + 1) + "  " + (it.name || it.nickname) + "  (" + it.date + ")");
    console.log("    " + it.idea);
  });
}

function remove(args) {
  const n = parseInt(args[0], 10);
  const items = load();
  if (!n || n < 1 || n > items.length) fail("give a number between 1 and " + items.length + " (see: list).");
  const [gone] = items.splice(n - 1, 1);
  save(items);
  console.log("Removed #" + n + " by " + (gone.name || gone.nickname) + ". Now deploy the site.");
}

const [cmd, ...rest] = process.argv.slice(2);
(async function () {
  try {
    if (cmd === "add") await add(rest);
    else if (cmd === "list") list();
    else if (cmd === "remove") remove(rest);
    else console.log("Usage:\n  node tools/ideas.js add [\"Name\" \"Idea\" [YYYY-MM-DD]]\n  node tools/ideas.js list\n  node tools/ideas.js remove <number>");
  } catch (e) {
    fail(e.message);
  }
})();
