import fs from "fs";
import { marked } from "marked";

const OUTPUT_DIRECTORY = "docs";
const OUTPUT_FILE = "index.html";
const OUTPUT_PATH = `${OUTPUT_DIRECTORY}/${OUTPUT_FILE}`;
const ABOUT_ME_REMOTE =
  "https://raw.githubusercontent.com/carlcidromero/content/refs/heads/develop/pages/home/about-me.md";
const CSS_REMOTE =
  "https://raw.githubusercontent.com/carlcidromero/ui/refs/heads/develop/styles/main.css";
const CSS_OUTPUT_FILE = "index.css";

(async () => {
  const markdownResponse = await fetch(ABOUT_ME_REMOTE);
  const markdown = await markdownResponse.text();
  const cssResponse = await fetch(CSS_REMOTE);
  const css = await cssResponse.text();
  const parsed = marked.parse(markdown);

  const page = (html) => `<!doctype html>
<html lang="en">
<head>
  <link rel="stylesheet" href="index.css" />
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ccrghio-staging</title>
</head>
<body>
  <main><article>${html}</article></main>
</body>
</html>
`;

  fs.mkdirSync(OUTPUT_DIRECTORY, { recursive: true });

  fs.writeFileSync(`${OUTPUT_DIRECTORY}/${CSS_OUTPUT_FILE}`, css);
  fs.writeFileSync(OUTPUT_PATH, page(parsed));
})();
