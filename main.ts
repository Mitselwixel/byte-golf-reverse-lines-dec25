const fs = require("fs");

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text ? text.replace(/\n$/, "").split("\n") : [];
fs.writeFileSync("/output/" + name.replace(".in", ".out"), lines.map(line => [...line].reverse().join("") + "\n").join(""));
