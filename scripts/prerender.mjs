// Runs after the build. Renders the page to static HTML, inlines the CSS, adds SEO tags,
// and writes robots.txt and sitemap.xml. Set SITE_URL (or let Vercel/Netlify provide it)
// to get canonical, Open Graph and sitemap URLs.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const dist = path.resolve("dist");
const { render, site } = await import(pathToFileURL(path.resolve("dist-server/entry-server.js")).href);

const host = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) || process.env.URL || process.env.CF_PAGES_URL || "";
const base = host.replace(/\/$/, "");
const abs = (p) => (base ? `${base}${p}` : "");

let html = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// 1. Inline the stylesheet: one less request before first paint
html = html.replace(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (_, href) => `<style>${fs.readFileSync(path.join(dist, href), "utf8")}</style>`);

// 2. Static HTML for the page
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);

// 3. SEO and sharing tags
const title = "Goodluck Titiloye | Web3 Founder & Growth Operator";
const desc = "Goodluck Titiloye is a Web3 entrepreneur, founder and business development and growth operator. He builds Orboltlabs, an agentic AI execution infrastructure for Solana, and grows Web3 projects through partnerships, community and go-to-market.";
const sameAs = site.hero.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href);
const person = {
  "@context": "https://schema.org", "@type": "Person", name: site.name,
  jobTitle: "Web3 founder and growth operator", description: desc, sameAs,
  ...(base && { url: base + "/", image: abs("/images/portrait.webp") }),
};
const head = [
  base && `<link rel="canonical" href="${base}/" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:title" content="${title}" />`,
  `<meta property="og:description" content="${desc}" />`,
  base && `<meta property="og:url" content="${base}/" />`,
  base && `<meta property="og:image" content="${abs("/og.jpg")}" />`,
  base && `<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`,
  `<meta name="twitter:card" content="${base ? "summary_large_image" : "summary"}" />`,
  `<meta name="twitter:title" content="${title}" />`,
  `<meta name="twitter:description" content="${desc}" />`,
  base && `<meta name="twitter:image" content="${abs("/og.jpg")}" />`,
  `<script type="application/ld+json">${JSON.stringify(person)}</script>`,
].filter(Boolean).join("\n    ");
html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${desc}" />`).replace("</head>", `    ${head}\n  </head>`);
fs.writeFileSync(path.join(dist, "index.html"), html);

// 4. robots.txt and sitemap.xml
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ""}`);
if (base) fs.writeFileSync(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}/</loc></url></urlset>\n`);
console.log(`prerendered ${(html.length / 1024).toFixed(1)} KB html${base ? `, site url ${base}` : ", no site url found (set SITE_URL for canonical/OG/sitemap)"}`);
