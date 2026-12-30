const assert = require("node:assert/strict");
const { series, forecast, mae } = require("./model");
const y = series(35, 2, 0);
assert.deepEqual(forecast(y.slice(0, 28)), y.slice(28));
assert.throws(() => forecast([1]));
assert.equal(mae([3, 1], [5, 3]), 2);
console.log("bakery-forecast passed");
