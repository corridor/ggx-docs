import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import { gitLastModifiedForFile } from "./integrations/sitemap-lastmod.mjs";

// Starlight's "Last updated" date reads the git committer date, which a rebase rewrites for every
// commit it replays. Use the same author-date source as the sitemap's <lastmod> so the visible
// date, the dateModified schema in Head.astro and the sitemap agree.
export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  // Pages that opt out with `lastUpdated: false` keep no date.
  if (!route.lastUpdated || !route.entry.filePath) return;

  const date = gitLastModifiedForFile(route.entry.filePath);
  if (date) route.lastUpdated = new Date(date);
});
