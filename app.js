function run(d, t) {
  let v = 0,
    spikes = [],
    path = [],
    input = [];
  for (let i = 0; i <= 240; i++) {
    let x = 10 + i * 2.5;
    v *= Math.exp(-1 / t);
    path.push([x, 162 - 97 * v]);
    if (i >= 10 && (i - 10) % d === 0 && input.length < 8) {
      input.push(x);
      v += 0.45;
      path.push([x, 162 - 97 * v]);
      if (v >= 1) {
        spikes.push(i);
        v = 0;
        path.push([x, 162]);
      }
    }
  }
  return { input, spikes, path };
}
if (typeof document === "undefined") module.exports = run;
else {
  let $ = (x) => document.getElementById(x);
  function draw() {
    let d = +$("gap").value,
      t = +$("tau").value,
      { input, spikes, path } = run(d, t);
    $("g").textContent = d + " ms";
    $("t").textContent = t + " ms";
    $("count").textContent = spikes.length + " spikes";
    $("trace").innerHTML =
      '<path stroke="#ffa669" stroke-dasharray="6 4" d="M10 65H610"/><text x="495" y="55" fill="#ffcf88" font-size="13">THRESHOLD 1</text><polyline fill="none" stroke="#87f7d6" stroke-width="2.4" points="' +
      path.join(" ") +
      '"/>' +
      input
        .map(
          (x) =>
            '<path stroke="white" stroke-width="3" d="M' + x + ' 173v15"/>',
        )
        .join("") +
      spikes
        .map(
          (i) =>
            '<path stroke="#ffd182" stroke-width="4" d="M' +
            (10 + i * 2.5) +
            ' 4v22"/>',
        )
        .join("");
    $("result").textContent =
      "After one gap, " +
      (100 * Math.exp(-d / t)).toFixed(1) +
      "% of an isolated pulse remains. " +
      (spikes.length
        ? "Spikes at " + spikes.join(" and ") + " ms."
        : "The trace never reaches threshold.");
  }
  $("burst").onclick = () => {
    $("gap").value = 3;
    draw();
  };
  $("spread").onclick = () => {
    $("gap").value = 20;
    draw();
  };
  $("gap").oninput = $("tau").oninput = draw;
  draw();
}
