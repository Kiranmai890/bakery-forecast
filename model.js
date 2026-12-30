function series(n, trend, noise) {
  return Array.from({ length: n }, (_, i) =>
    Math.round(
      65 +
        trend * i +
        [0, 8, 2, 9, 15, 42, 32][i % 7] +
        noise * Math.sin(37 * i + 3),
    ),
  );
}
function forecast(train) {
  if (train.length < 14 || train.length % 7)
    throw Error("Use at least two complete weeks");
  const weeks = train.length / 7,
    mid = (weeks - 1) / 2;
  let xy = 0,
    xx = 0;
  train.forEach((v, i) => {
    let x = Math.floor(i / 7) - mid;
    xy += x * v;
    xx += x * x;
  });
  return Array.from({ length: 7 }, (_, d) =>
    Math.max(
      0,
      Math.round(
        train.filter((_, i) => i % 7 === d).reduce((a, b) => a + b, 0) / weeks +
          ((weeks - mid) * xy) / xx,
      ),
    ),
  );
}
function mae(a, b) {
  return a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length;
}
if (typeof module !== "undefined") module.exports = { series, forecast, mae };
