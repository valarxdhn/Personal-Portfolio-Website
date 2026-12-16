const { test } = require("node:test");
const { strictEqual } = require("node:assert");
const { readFileSync } = require("node:fs");
const { createHash } = require("node:crypto");
const { resolve } = require("node:path");

// Registered Audio Wordmark, revision 5a736cd3c1f6f19802f61ebb10e1701b9f7aa26e
const originals = {
  "vendor/threeui/NeuformIsolatedEffects.tsx.txt": "fe9856234253bc3c1a13b3afb84f3d84644dfa6d578e7203bb3e1dd5eced1b75",
  "src/shaders/neuform-isolated/sources/audio-wordmark.html": "26f0d8d0449483ce146183c7fbeed26e93f9aaa90bccf327c0140f679da23480",
  "vendor/threeui/threeui.css": "efe4447139f1358dd8e9be68edf6fa46cbefbd1de423a4d6c439ca61d2c8eccf"
};
for (const [path, digest] of Object.entries(originals)) {
  test(path, () => {
    const bytes = readFileSync(resolve(__dirname, "..", path));
    strictEqual(createHash("sha256").update(bytes).digest("hex"), digest);
  });
}
