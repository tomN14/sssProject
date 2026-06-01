import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "./compiler.js";

const packageRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const SSS_PREFIX = "/__sss__/";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function createHandler(siteRoot) {
  return (req, res) => {
    const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);

    if (urlPath.startsWith(SSS_PREFIX)) {
      const fileName = urlPath.slice(SSS_PREFIX.length);
      if (fileName === "client.js" || fileName === "compiler.js") {
        const filePath = join(packageRoot, "src", fileName);
        res.writeHead(200, { "Content-Type": "text/javascript; charset=utf-8" });
        res.end(readFileSync(filePath));
        return;
      }
    }

    let filePath = resolveFile(siteRoot, urlPath);

    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, "index.html");
    }

    if (!existsSync(filePath)) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }

    const ext = extname(filePath);

    if (ext === ".sss") {
      const css = compile(readFileSync(filePath, "utf8"));
      res.writeHead(200, { "Content-Type": "text/css; charset=utf-8" });
      res.end(css);
      return;
    }

    res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" });
    res.end(readFileSync(filePath));
  };
}

function resolveFile(siteRoot, urlPath) {
  const cleanPath = urlPath === "/" ? "index.html" : urlPath.replace(/^\//, "");
  const sitePath = join(siteRoot, cleanPath);

  if (existsSync(sitePath)) return sitePath;

  const projectPath = join(process.cwd(), cleanPath);
  if (existsSync(projectPath)) return projectPath;

  return sitePath;
}

export function serve(options = {}) {
  const startPort = Number(options.port || process.env.PORT || 3000);
  const siteRoot = join(process.cwd(), options.dir || ".");

  function start(port) {
    const server = createServer(createHandler(siteRoot));

    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        if (port >= startPort + 10) {
          console.error(
            `Ports ${startPort}-${port} are in use. Stop the other server or run: PORT=3010 sss serve`
          );
          process.exit(1);
        }

        console.warn(`Port ${port} is in use, trying ${port + 1}...`);
        start(port + 1);
        return;
      }

      console.error(err.message);
      process.exit(1);
    });

    server.listen(port, () => {
      console.log(`SSS dev server running at http://localhost:${port}`);
      console.log(`Serving ${siteRoot}`);
    });
  }

  start(startPort);
}
