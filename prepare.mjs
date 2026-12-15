import fs from "node:fs";
const bytes = fs.readFileSync("public/Siva-Prasad.pdf");
if (bytes.subarray(0, 5).toString() !== "%PDF-") throw Error("Expected a PDF");
fs.writeFileSync(
  "src/resume-bytes.ts",
  'export default "' + bytes.toString("base64") + '";\n',
);
