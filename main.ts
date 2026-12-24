const fs = require("fs");

const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name, "utf-8");
const lines = data ? data.replace(/\n$/, "").split("\n") : [];
fs.writeFileSync("/output/" + name.replace(".in", ".out"), lines.map(line => [...line].reverse().join("") + "\n").join(""));