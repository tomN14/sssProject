import { compile } from "./compiler.js";

async function loadSssStylesheets() {
  const links = [...document.querySelectorAll('link[rel~="stylesheet"][href$=".sss"]')];

  await Promise.all(
    links.map(async (link) => {
      const response = await fetch(link.href);
      const css = compile(await response.text());
      const style = document.createElement("style");
      style.textContent = css;
      link.replaceWith(style);
    })
  );
}

loadSssStylesheets();
