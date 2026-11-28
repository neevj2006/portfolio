import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("is a native Next.js App Router project with Anime.js", async () => {
  const [page, packageJson, nextConfig] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
  ]);

  assert.match(page, /^"use client";/);
  assert.match(page, /from "animejs"/);
  assert.match(page, /animate\("/);
  assert.match(page, /stagger\(/);
  assert.match(packageJson, /"dev": "next dev"/);
  assert.match(packageJson, /"build": "next build"/);
  assert.match(packageJson, /"animejs":/);
  assert.doesNotMatch(packageJson, /vinext|vite|wrangler/);
  assert.match(nextConfig, /unoptimized: true/);
});

test("uses the supplied student positioning and curated project lineup", async () => {
  const [page, css] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /Expected Dec 2027/);
  assert.match(page, /3\.7\/4\.0/);
  assert.match(page, /neevj2006@gmail\.com/);
  assert.doesNotMatch(page, /nj2006@bu\.edu/);
  assert.match(page, /Vehicle Speed Detection/);
  assert.match(page, /DevRelay/);
  assert.match(page, /https:\/\/devrelay-delta\.vercel\.app\//);
  assert.match(page, /https:\/\/github\.com\/neevj2006\/DevRelay/);
  assert.match(page, /F1 Race Predictor/);
  assert.match(page, /https:\/\/github\.com\/neevj2006\/F1_Race_Predictor/);
  assert.match(page, /Gideon/);
  assert.match(page, /FraudGraph/);
  assert.match(page, /SpecGuard/);
  assert.match(page, /TransitPulse/);
  assert.match(page, /https:\/\/github\.com\/neevj2006/);
  assert.doesNotMatch(page, /Engineering practices/);
  assert.match(page, /SportsExcitement/);
  assert.match(page, /B\.S\. Computer Engineering/);
  assert.match(page, /Summer 2027/);
  assert.doesNotMatch(page, /research-grade|AI Automation Intern|B\.E\.|TalentHome|Personalized Learning Assistant|Cryptojacking Attack Analysis|workflow improvement|View production|GenZ Script/);
  assert.match(page, /className="skill-block"/);
  assert.doesNotMatch(page, /orbit|500\+/i);
  assert.doesNotMatch(page, /92\.08|CIFAR-10|House Price Regression|3\.77|Expected May 2027/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /:focus-visible/);

  await Promise.all([
    access(new URL("../public/neev-jain.jpeg", import.meta.url)),
    access(new URL("../public/Resume.pdf", import.meta.url)),
    access(new URL("../public/Resume-FullStack.pdf", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
});

test("publishes the preferred URL and crawl files in the production build", async () => {
  const [html, robots, sitemap] = await Promise.all(
    ["index.html", "robots.txt.body", "sitemap.xml.body"].map((file) =>
      readFile(new URL(`../.next/server/app/${file}`, import.meta.url), "utf8"),
    ),
  );
  assert.match(html, /<link rel="canonical" href="https:\/\/neevjain\.dev\/?"\/>/);
  assert.ok(html.includes('"@type":"ProfilePage"'));
  assert.ok(robots.includes("Sitemap: https://neevjain.dev/sitemap.xml"));
  assert.ok(sitemap.includes("<loc>https://neevjain.dev/</loc>"));
});


test("renders the simplified portfolio and requested featured order", async () => {
  const html = await readFile(new URL("../.next/server/app/index.html", import.meta.url), "utf8");
  const cards = [...html.matchAll(/<article class="project-card" aria-label="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(cards, ["DevRelay", "TransitPulse", "SpecGuard", "FraudGraph"]);
  for (const title of ["Projects", "About", "Experience", "Contact"]) {
    assert.ok(html.includes(`<h2>${title}</h2>`));
  }
  assert.doesNotMatch(html, /class="(?:marquee|network-field|project-visual|scan-beam|cricket-section)"/);
  assert.ok(html.includes('class="nav-links"'));
  assert.ok(html.includes('src="/neev-jain.jpeg"'));
});
