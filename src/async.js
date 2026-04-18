import fs from "fs";

fs.readFile("data/sample.txt", "utf-8", (err, data) => {
  if (err) return console.error(err);
  console.log(data);
});

console.log("This prints immediately");