const $ = (id) => document.getElementById(id);
const value = (id) => Number($(id).value);
const percent = (x) => (100 * x).toFixed(1) + "%";
const hero = (label, title, detail) =>
  '<div class="hero">' +
  label +
  "<strong>" +
  title +
  "</strong><span>" +
  detail +
  "</span></div>";
const bar = (label, ratio, amount) =>
  '<div class="line"><span>' +
  label +
  "</span><b>" +
  amount +
  '</b></div><div class="track"><div class="fill" style="width:' +
  Math.max(0, Math.min(100, 100 * ratio)) +
  '%"></div></div>';

function plot(series, cut, points = []) {
  const values = series.flatMap((s) => s.values).filter(Number.isFinite);
  const lo = Math.min(...values) - 3,
    hi = Math.max(...values) + 3;
  const x = (i) => 42 + (i * 590) / (series[0].values.length - 1),
    y = (v) => 185 - (160 * (v - lo)) / (hi - lo);
  const lines = Array.from({ length: 5 }, (_, i) => {
    let n = lo + (i * (hi - lo)) / 4;
    return (
      '<path stroke="#dae1e6" d="M42 ' +
      y(n) +
      'H632"/><text x="2" y="' +
      (y(n) + 4) +
      '">' +
      n.toFixed(0) +
      "</text>"
    );
  }).join("");
  const paths = series
    .map(
      (s) =>
        '<polyline fill="none" stroke="' +
        s.color +
        '" stroke-width="3" points="' +
        s.values.map((v, i) => (v == null ? "" : x(i) + "," + y(v))).join(" ") +
        '"/>',
    )
    .join("");
  return (
    '<svg viewBox="0 0 650 217" role="img" aria-label="Time series, earlier observations on the left"><g font-size="13" fill="#53616b">' +
    (cut
      ? '<rect x="' +
        x(cut) +
        '" width="' +
        (632 - x(cut)) +
        '" y="10" height="179" fill="var(--wash)"/>'
      : "") +
    lines +
    paths +
    points
      .map(
        (i) =>
          '<circle fill="#dc4927" stroke="white" stroke-width="2" cx="' +
          x(i) +
          '" cy="' +
          y(series[0].values[i]) +
          '" r="6"/>',
      )
      .join("") +
    '<text x="42" y="210">1</text><text x="610" y="210">' +
    series[0].values.length +
    "</text></g></svg>"
  );
}
function render() {
  const n = value("days"),
    y = series(n + 7, value("trend"), value("noise")),
    pred = forecast(y.slice(0, n)),
    actual = y.slice(n),
    plan = pred.map((x) => x + value("stock"));
  $("result").innerHTML =
    hero(
      "Seven-day production plan",
      plan.reduce((a, b) => a + b) + " loaves",
      plan.reduce((s, v, i) => s + Math.max(0, actual[i] - v), 0) +
        " missed orders · " +
        plan.reduce((s, v, i) => s + Math.max(0, v - actual[i]), 0) +
        " left over",
    ) +
    "<h2>Daily orders and forecast</h2>" +
    plot(
      [
        { values: y, color: "#485a74" },
        {
          values: Array(n - 1)
            .fill(null)
            .concat(y[n - 1], pred),
          color: "#db602b",
        },
      ],
      n - 0.5,
    ) +
    "<p>Blue shows orders. Orange shows the forecast for the shaded week.</p>" +
    bar("Forecast MAE", mae(actual, pred) / 50, mae(actual, pred).toFixed(1)) +
    bar(
      "Last week MAE",
      mae(actual, y.slice(n - 7, n)) / 50,
      mae(actual, y.slice(n - 7, n)).toFixed(1),
    ) +
    '<div class="line">' +
    plan
      .map(
        (v, i) =>
          "<small>" +
          ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"][i] +
          "<br><b>" +
          v +
          "</b></small>",
      )
      .join("") +
    "</div>";
}
function update() {
  for (const el of document.querySelectorAll("input[type=range]"))
    $(el.id + "Out").textContent = el.value;
  render();
}
document.querySelector("aside").addEventListener("input", update);
$("reset").onclick = () => {
  for (const el of document.querySelectorAll("input,textarea"))
    el.value = el.defaultValue;
  for (const el of document.querySelectorAll("select")) el.selectedIndex = 0;
  update();
};
update();
