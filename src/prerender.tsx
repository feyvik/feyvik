/** @format */

import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { ServerStyleSheet } from "styled-components";
import App from "./App";

export { PAGES } from "./data/pages";

// Turns one page into HTML. Used by scripts/prerender.js during the build.
// eslint-disable-next-line react-refresh/only-export-components
export function renderPage(path: string) {
  const sheet = new ServerStyleSheet();
  const html = renderToString(
    sheet.collectStyles(
      <StrictMode>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </StrictMode>
    )
  );
  return { html, styles: sheet.getStyleTags() };
}
