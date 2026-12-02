// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  output: "static",
  // 部署时改成你的正式域名（影响 canonical / Open Graph / sitemap）
  site: "https://example.com",
  // Styles go into the page itself, so the first paint does not wait for a stylesheet request.
  build: { inlineStylesheets: "always" },
  // sitemap-index.xml for search engines; the 404 page is left out.
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page) })],
});
