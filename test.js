const run = require("./app"),
  a = require("node:assert/strict");
for (let d = 1; d <= 30; d++)
  for (let t = 3; t <= 40; t++) {
    let r = run(d, t),
      q = Math.exp(-d / t),
      k = 1;
    while (k <= 8 && (0.45 * (1 - q ** k)) / (1 - q) < 1) k++;
    a.equal(r.input.length, 8);
    a.equal(r.spikes.length, Math.floor(8 / k));
  }
console.log(run(3, 15).spikes, run(20, 15).spikes);
