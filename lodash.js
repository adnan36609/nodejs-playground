let loadash = require("lodash");

let data = [
  "adnan",
  "aman",
  "adnan",
  1,
  4,
  6,
  2,
  7,
  3,
  6,
  1,
  4,
  4,
  3,
  2,
  5,
  5,
  7,
  3,
  3,
  "person",
  "person",
];

let filter=loadash.uniq(data);
console.log(filter)

// we use _ instead of loadash
// thus _.uniq() and _ = require("lodash")