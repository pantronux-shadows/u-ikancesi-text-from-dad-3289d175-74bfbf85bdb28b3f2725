const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });

// Draft 1 dad text
const text = "Not reading all that. If your car is making a noise, turn up the radio. If you need money, get a third job.";

fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
console.log("Wrote dad text entry.");
