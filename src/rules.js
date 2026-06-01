/**
 * Simple CSS property expansions.
 */

const PAD_SIDES = {
  L: "padding-left",
  R: "padding-right",
  U: "padding-top",
  D: "padding-bottom",
};

export const expansions = {
  center(value) {
    const v = String(value).trim().toLowerCase();

    if (v === "true" || v === "both") {
      return {
        display: "flex",
        "justify-content": "center",
        "align-items": "center",
      };
    }

    if (v === "horizontal" || v === "x") {
      return {
        display: "flex",
        "justify-content": "center",
      };
    }

    if (v === "vertical" || v === "y") {
      return {
        display: "flex",
        "align-items": "center",
      };
    }

    return null;
  },

  stack(value) {
    if (String(value).trim().toLowerCase() !== "true") return null;

    return {
      display: "flex",
      "flex-direction": "column",
    };
  },

  row(value) {
    if (String(value).trim().toLowerCase() !== "true") return null;

    return {
      display: "flex",
      "flex-direction": "row",
    };
  },

  spread(value) {
    if (String(value).trim().toLowerCase() !== "true") return null;

    return {
      display: "flex",
      "justify-content": "space-between",
      "align-items": "center",
    };
  },

  fill(value) {
    if (String(value).trim().toLowerCase() !== "true") return null;

    return {
      width: "100%",
      height: "100%",
    };
  },
};

function unwrap(value) {
  const trimmed = String(value).trim();
  const match = trimmed.match(/^\[(.*)\]$/s);
  return match ? match[1].trim() : trimmed;
}

function expandHeightRange(value) {
  const [lower, higher] = unwrap(value).split(",").map((part) => part.trim());
  const result = {};

  if (lower) result["min-height"] = lower;
  if (higher) result["max-height"] = higher;

  return result;
}

function expandPad(property, value) {
  if (property === "pad") {
    return { padding: value };
  }

  const dirs = property.slice(4).split("-").filter(Boolean);
  const result = {};

  for (const dir of dirs) {
    const side = PAD_SIDES[dir];
    if (side) result[side] = value;
  }

  return Object.keys(result).length ? result : null;
}

export function expandProperty(property, value) {
  if (property === "height-range") return expandHeightRange(value);
  if (property === "font") return { "font-family": unwrap(value) };
  if (property === "border-r") return { "border-radius": unwrap(value) };
  if (property === "border") return { border: unwrap(value) };
  if (property === "bg") return { background: unwrap(value) };
  if (property === "pad" || property.startsWith("pad-")) return expandPad(property, value);

  const expand = expansions[property];
  if (!expand) return null;

  return expand(value);
}
