# SSS — Simple Style Sheets

A simpler way to write CSS. Use `.sss` files with intuitive properties like `center: true` instead of flexbox boilerplate.

## Install

```bash
npm install -g @a-developer-who-exists/sss-css
```

Or in a project:

```bash
npm install @a-developer-who-exists/sss-css
```

## Quick start

**1. Create `styles.sss`:**

```css
.page {
  center: true;
  height-range: [100vh, 100vh];
  bg: [#11111b];
  font: [system-ui, sans-serif];
}

.card {
  center: true;
  pad: 16px;
  border-r: [12px];
  bg: [#1e1e2e];
}
```

**2. Link it in HTML:**

```html
<script type="module" src="/__sss__/client.js"></script>
<link rel="stylesheet" href="styles.sss" />
```

**3. Start the dev server:**

```bash
sss serve .
```

Open the URL it prints (default `http://localhost:3000`).

No `.css` file needed — SSS compiles on the fly.

## CLI

```bash
# Dev server (compiles .sss in the browser and over HTTP)
sss serve .
sss serve examples

# Compile to stdout
sss styles.sss

# Compile to a file (optional)
sss styles.sss output.css
```

## HTML setup

When using `sss serve`, add this once in your HTML `<head>`:

```html
<script type="module" src="/__sss__/client.js"></script>
<link rel="stylesheet" href="styles.sss" />
```

The dev server serves the runtime at `/__sss__/client.js` automatically.

If you installed locally with npm, you can also use:

```html
<script type="module" src="./node_modules/@a-developer-who-exists/sss-css/src/client.js"></script>
<link rel="stylesheet" href="styles.sss" />
```

## SSS syntax

| SSS | Compiles to |
|-----|-------------|
| `center: true` | flex center (both axes) |
| `center: horizontal` | center on X axis |
| `center: vertical` | center on Y axis |
| `stack: true` | flex column |
| `row: true` | flex row |
| `spread: true` | space-between |
| `fill: true` | width/height 100% |
| `height-range: [10vh, 20vh]` | min-height + max-height |
| `font: [system-ui, sans-serif]` | font-family |
| `bg: [#11111b]` | background |
| `border-r: [12px]` | border-radius |
| `border: [1px solid #333]` | border |
| `pad: 12px` | padding (all sides) |
| `pad-L: 8px` | padding-left |
| `pad-R: 8px` | padding-right |
| `pad-U: 8px` | padding-top |
| `pad-D: 8px` | padding-bottom |
| `pad-L-R: 12px` | padding left + right |
| `pad-L-R-U: 12px` | padding left + right + top |

Standard CSS properties (`width`, `color`, `gap`, etc.) pass through unchanged.

## Programmatic use

```js
import { compile } from "@a-developer-who-exists/sss-css";

const css = compile(`
  .box {
    center: true;
    pad: 16px;
  }
`);
```

## Publish to npm

1. Update `author` and `repository` in `package.json`
2. Create a GitHub repo and push the code
3. Log in: `npm login`
5. Publish: `npm publish`

## License

MIT
