const fs = require("fs");
const file = process.argv[2];
if (!file) { console.error("Usage: node index.js file.txt"); process.exit(1); }
const text = fs.readFileSync(file, "utf-8");
console.log(`📄 Lines: ${text.split("\n").length} | Words: ${text.trim().split(/\s+/).length} | Characters: ${text.length}`);
