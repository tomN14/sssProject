import { expandProperty } from "./rules.js";

const COMMENT = /\/\*[\s\S]*?\*\//g;

function stripComments(input) {
  return input.replace(COMMENT, "");
}

function parseDeclarations(block) {
  const declarations = [];

  for (const chunk of block.split(";")) {
    const line = chunk.trim();
    if (!line) continue;

    const colon = line.indexOf(":");
    if (colon === -1) continue;

    const property = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim();
    if (!property) continue;

    declarations.push({ property, value });
  }

  return declarations;
}

function expandDeclaration(property, value) {
  const expanded = expandProperty(property, value);

  if (expanded) {
    return Object.entries(expanded).map(([prop, val]) => ({
      property: prop,
      value: val,
    }));
  }

  return [{ property, value }];
}

function formatDeclarations(declarations) {
  return declarations
    .map(({ property, value }) => `  ${property}: ${value};`)
    .join("\n");
}

function compileRule(selector, block) {
  const declarations = parseDeclarations(block);
  const merged = new Map();

  for (const { property, value } of declarations) {
    for (const decl of expandDeclaration(property, value)) {
      merged.set(decl.property, decl.value);
    }
  }

  const output = [...merged.entries()].map(([property, value]) => ({
    property,
    value,
  }));

  return `${selector.trim()} {\n${formatDeclarations(output)}\n}`;
}

export function compile(input) {
  const cleaned = stripComments(input);
  const rules = [];
  let depth = 0;
  let start = -1;
  let selector = "";

  for (let i = 0; i < cleaned.length; i += 1) {
    const char = cleaned[i];

    if (char === "{") {
      if (depth === 0) {
        selector = cleaned.slice(start, i).trim();
        start = i + 1;
      }
      depth += 1;
      continue;
    }

    if (char === "}") {
      depth -= 1;
      if (depth === 0 && selector) {
        const block = cleaned.slice(start, i);
        rules.push(compileRule(selector, block));
        selector = "";
        start = -1;
      }
      continue;
    }

    if (depth === 0 && start === -1 && !/\s/.test(char)) {
      start = i;
    }
  }

  return `${rules.join("\n\n")}\n`;
}
