# Libraries used by the Agent Portal

Loaded by `src/pitchday.js` only when needed. Unchanged copies (qrcode.js is minified), kept here so the portal doesn't run code from another site.

| File | Package | License |
|---|---|---|
| pdf.min.mjs, pdf.worker.min.mjs | pdfjs-dist 6.5.438 (legacy build) | Apache-2.0 |
| mammoth.browser.min.js | mammoth 1.13.1 | BSD-2-Clause |
| qrcode.js | qrcode-generator 2.0.4 | MIT |

Keep pdfjs-dist current: writers upload the PDFs it opens, and versions 5.6.83 to 6.2.107 have a known security hole (GHSA-hq66-cqwq-w95j).
