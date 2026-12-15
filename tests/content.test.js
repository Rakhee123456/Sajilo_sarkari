// Guards the editorial rule that shipping copy never uses typographic long dashes.
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const files = [
  "README.md",
  "README_AI.md",
  "PLAN.md",
  ".env.example",
  ".github/workflows/ci.yml",
  ".nvmrc",
  "Dockerfile",
  "docker-compose.yml",
  "client/index.html",
  "client/.env.example",
  "client/package.json",
  "client/public/robots.txt",
  "client/public/favicon.svg",
  "client/public/logo.svg",
  "client/public/site.webmanifest",
  "client/src/App.jsx",
  "client/src/AiChat.jsx",
  "client/src/Logo.jsx",
  "client/src/main.jsx",
  "client/src/api.js",
  "client/src/data.js",
  "client/src/media.js",
  "client/src/mediaFallback.js",
  "client/src/styles.css",
  "server/.env.example",
  "server/src/ai.js",
  "server/src/data.js",
  "server/src/index.js",
  "server/src/media.js",
  "server/src/mediaFallback.js",
  "server/src/models.js",
  "server/src/seed.js",
  "server/src/validate.js",
  "server/.gitignore",
  "server/package.json",
  "mobile/App.js",
  "mobile/src/data.js",
  "mobile/README.md",
  "tests/ai.test.js",
  "tests/api.test.js",
  "tests/data.test.js",
];

const longDash = /[\u2013\u2014]/;
let failures = 0;

for (const file of files) {
  const full = path.join(root, file);
  const text = fs.readFileSync(full, "utf8");
  text.split("\n").forEach((line, index) => {
    if (longDash.test(line)) {
      console.error(`${file}:${index + 1} contains a long dash`);
      failures += 1;
    }
  });
}

if (failures) {
  process.exit(1);
}
console.log(`All content tests passed: ${files.length} files checked, no long dashes`);
