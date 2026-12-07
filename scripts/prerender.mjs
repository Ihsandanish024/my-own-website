import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { PassThrough } from "node:stream";
import React from "react";
import { renderToPipeableStream } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";

const routes = [
  "/",
  "/about",
  "/contact",
  "/blogs",
  "/portfolio",
  "/arabic-courses",
  "/spoken-gulf-arabic-course",
  "/standard-arabic-course",
  "/arabic-grammar-course",
  "/arabic-poetry-course",
  "/quran-reading-memorization-course",
  "/quran-studies/qaida",
  "/quran-studies/nazra",
  "/quran-studies/hifz",
  "/islamic-studies",
  "/hadith-studies-course",
  "/islamic-fiqh-course",
  "/nikah-guidance-course",
  "/english-courses",
  "/english-courses/grammar",
  "/spoken-english-course",
  "/urdu-courses",
  "/urdu-poetry-course",
  "/pashto-courses",
  "/pashto-poetry-course",
];

const headTagPattern = /<title\b[^>]*>[\s\S]*?<\/title>|<(?:meta|link)\b[^>]*\/?>/gi;

const removeTemplateSeo = (html) =>
  html
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, "")
    .replace(/<meta\b(?=[^>]*\bname="description")[^>]*\/?>/i, "")
    .replace(/<meta\b(?=[^>]*\bname="twitter:[^"]+")[^>]*\/?>/gi, "")
    .replace(/<meta\b(?=[^>]*\bproperty="og:[^"]+")[^>]*\/?>/gi, "")
    .replace(/<meta\b(?=[^>]*\bname="robots")[^>]*\/?>/i, "")
    .replace(/<link\b(?=[^>]*\brel="canonical")[^>]*\/?>/i, "");

const renderRoute = async (route, App, ThemeProvider) =>
  new Promise((resolveHtml, rejectHtml) => {
    const errors = [];
    const chunks = [];
    const output = new PassThrough();
    output.on("data", (chunk) => chunks.push(chunk));
    output.on("error", rejectHtml);
    output.on("end", () => {
      if (errors.length) {
        rejectHtml(errors[0]);
        return;
      }
      resolveHtml(Buffer.concat(chunks).toString("utf8"));
    });

    const app = React.createElement(
      React.StrictMode,
      null,
      React.createElement(
        MemoryRouter,
        { initialEntries: [route] },
        React.createElement(ThemeProvider, null, React.createElement(App)),
      ),
    );

    let stream;
    stream = renderToPipeableStream(app, {
      onAllReady() {
        stream.pipe(output);
      },
      onShellError: rejectHtml,
      onError(error) {
        errors.push(error);
      },
    });
  });

const vite = await createServer({
  appType: "custom",
  logLevel: "error",
  server: { middlewareMode: true },
});

try {
  const [{ default: App }, { ThemeProvider }] = await Promise.all([
    vite.ssrLoadModule("/src/App.tsx"),
    vite.ssrLoadModule("/src/context/ThemeContext.tsx"),
  ]);
  const templatePath = resolve("dist/index.html");
  const template = removeTemplateSeo(await readFile(templatePath, "utf8"));

  for (const route of routes) {
    const rendered = await renderRoute(route, App, ThemeProvider);
    const headTags = [];
    const body = rendered.replace(headTagPattern, (tag) => {
      headTags.push(tag);
      return "";
    });
    const document = template
      .replace("</head>", `${headTags.join("\n")}\n</head>`)
      .replace(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
    const target = route === "/"
      ? templatePath
      : resolve("dist", route.slice(1), "index.html");

    if (!document.includes(`<div id="root">${body}</div>`)) {
      throw new Error(`Could not inject prerendered route: ${route}`);
    }

    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, document);
  }
} finally {
  await vite.close();
}
