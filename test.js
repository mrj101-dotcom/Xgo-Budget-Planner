// Xgo Budget Planner v1000.0 — jsdom tests (Xgo new specifications v1000.0)
// Run: node test.js  (needs jsdom: npm install jsdom, or NODE_PATH to a jsdom install)
"use strict";
const fs = require("fs");
const path = require("path");
let JSDOM, VirtualConsole;
try { ({ JSDOM, VirtualConsole } = require("jsdom")); }
catch (e) { ({ JSDOM, VirtualConsole } = require(path.join(process.env.HOME, "workspace/test-v130/node_modules/jsdom"))); }
const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name); } }
const errors = [];
const vc = new VirtualConsole();
vc.on("jsdomError", (e) => { const m = String((e && e.message) || e); if (/scrollTo|scrollIntoView|getContext|canvas|Not implemented/i.test(m)) return; errors.push(m); });
const dom = new JSDOM(html, { runScripts: "dangerously", url: "http://localhost/", pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window, d = w.document;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function specChecks(limitWord) {
  check("spec v1000.0 in title and visible on page", d.title.includes("v1000.0") && d.body.textContent.includes("v1000.0"));
  check("spec viewport meta (phone-first)", !!d.querySelector("meta[name=viewport]"));
  check("spec left icon rail with labelled buttons", d.querySelectorAll(".xgo-rail button").length >= 4 && [...d.querySelectorAll(".xgo-rail button")].every((b) => b.getAttribute("aria-label") && b.getAttribute("data-xgo-target")));
  check("spec rail buttons click without throwing", (() => { try { d.querySelectorAll(".xgo-rail button").forEach((b) => b.click()); return true; } catch (e) { return false; } })());
  const help = d.getElementById("xgo-help");
  check("spec help: steps, honest limits, privacy, licence", !!help && help.textContent.includes("How to use") && help.textContent.includes("Honest limits") && help.textContent.includes("privacy") && help.textContent.includes("All Rights Reserved") && help.textContent.includes(limitWord));
  check("spec phone css: rail padding + no overflow-x", html.includes("padding-left:56px") && html.includes("overflow-x:hidden") && html.includes(".xgo-rail{position:fixed;left:0"));
}

(async () => {
  specChecks("not financial advice");
  check("starts at $0.00 in/out/left in a fresh browser", d.getElementById("inTotal").textContent === "$0.00" && d.getElementById("outTotal").textContent === "$0.00" && d.getElementById("leftTotal").textContent === "$0.00");
  check("entry date defaults to today", d.getElementById("entryDate").value.length === 10);
  d.getElementById("desc").value = "Test pay"; d.getElementById("amount").value = "100"; d.getElementById("kind").value = "in";
  d.getElementById("submitBtn").click();
  check("add money-in: totals + row update", d.getElementById("inTotal").textContent === "$100.00" && d.getElementById("leftTotal").textContent === "$100.00" && d.getElementById("rows").textContent.includes("Test pay"));
  d.getElementById("desc").value = "Groceries"; d.getElementById("amount").value = "40.50"; d.getElementById("kind").value = "out"; d.getElementById("cat").value = "Food";
  d.getElementById("submitBtn").click();
  check("add money-out: left over $59.50 + spend bar", d.getElementById("outTotal").textContent === "$40.50" && d.getElementById("leftTotal").textContent === "$59.50" && d.getElementById("spendBars").textContent.includes("Food"));
  d.getElementById("desc").value = ""; d.getElementById("amount").value = "-5";
  d.getElementById("submitBtn").click();
  check("invalid entry rejected, totals unchanged", d.getElementById("outTotal").textContent === "$40.50");
  const period = d.getElementById("periodLabel").textContent;
  d.getElementById("nextBtn").click();
  check("next week: period moves, totals reset for that week", d.getElementById("periodLabel").textContent !== period && d.getElementById("inTotal").textContent === "$0.00");
  d.getElementById("todayBtn").click();
  check("This week returns to current period + totals", d.getElementById("periodLabel").textContent === period && d.getElementById("inTotal").textContent === "$100.00");
  check("saved locally (localStorage written)", Object.keys(w.localStorage).length > 0);
  check("no fetch/XHR/WebSocket, no external resources", !/fetch\(|XMLHttpRequest|WebSocket/.test(html) && !/<script[^>]+src=|<link[^>]+href="http/.test(html));
  check("no JS errors", errors.length === 0);
  console.log("\n" + pass + " passed, " + fail + " failed, " + errors.length + " JS errors");
  if (errors.length) console.log(errors);
  w.close(); process.exit(fail || errors.length ? 1 : 0);
})();
