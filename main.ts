const modulArsip = require("fs");
const berkasMasuk = modulArsip.readdirSync("/input")[0];
const isiMentah = modulArsip.readFileSync(`/input/${berkasMasuk}`, "utf-8");
const daftarBaris = isiMentah ? isiMentah.replace(/\n$/, "").split("\n") : [];
const keluaranTerbalik = daftarBaris.map(sebarisTeks => [...sebarisTeks].reverse().join("") + "\n").join("");
modulArsip.writeFileSync(`/output/${berkasMasuk.replace(".in", ".out")}`, keluaranTerbalik);