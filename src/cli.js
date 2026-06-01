#!/usr/bin/env node

import { readFileSync, writeFileSync } from "node:fs";
import { compile } from "./compiler.js";
import { serve } from "./serve.js";

const args = process.argv.slice(2);

function printHelp() {
  console.log(`SSS — a simpler CSS language (.sss files)

Usage:
  sss <file.sss> [output.css]   Compile to stdout, or write output.css
  sss serve [directory]         Dev server for .sss stylesheets

Examples:
  sss styles.sss
  sss styles.sss dist/styles.css
  sss serve .
  sss serve examples

Environment:
  PORT=3000                       Port for sss serve (default: 3000)
`);
}

if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
  printHelp();
  process.exit(args.length === 0 ? 1 : 0);
}

if (args[0] === "serve" || args[0] === "dev") {
  serve({ dir: args[1] || "." });
} else {
  const inputPath = args[0];
  const outputPath = args[1];
  const source = readFileSync(inputPath, "utf8");
  const css = compile(source);

  if (outputPath) {
    writeFileSync(outputPath, css, "utf8");
    console.error(`Compiled ${inputPath} → ${outputPath}`);
  } else {
    process.stdout.write(css);
  }
}
