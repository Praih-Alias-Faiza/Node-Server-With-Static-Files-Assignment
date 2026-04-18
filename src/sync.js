import fs from "fs";

const data = fs.readFileSync("data/sample.txt", "utf-8");

console.log(data);
console.log("This prints after file read completes");