import { readdirSync, readFileSync, writeFileSync } from "fs";
const name = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + name).map((byte) =>
  (byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122) ? byte ^ 32 : byte
);
writeFileSync("/output/" + name.slice(0, -2) + "out", bytes);
