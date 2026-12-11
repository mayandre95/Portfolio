#!/usr/bin/env node
// One-shot migration: CMS export -> public/images/* + src/data/data.json
// Usage (from frontend_react/): node scripts/migrate.mjs [path/to/export.json]
// Requires Node 18+ (global fetch). No dependencies.

import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXPORT_PATH = path.resolve(ROOT, process.argv[2] ?? '_migration/production_portfolio.json');
const IMAGES_DIR = path.join(ROOT, 'public', 'images');
const DATA_FILE = path.join(ROOT, 'src', 'data', 'data.json');

// Obvious spelling fixes, applied to exact strings (meaning unchanged).
const TEXT_FIXES = {
  // abouts
  'I use to be a chemist engeneer ; I went to the national school of science (ENCPB) and  then in parallel of my work I took night classes at the national conservatory also known as CNAM to obtain my diploma.':
    'I used to be a chemical engineer; I went to the national school of science (ENCPB) and then, in parallel with my work, I took night classes at the national conservatory, also known as CNAM, to obtain my diploma.',
  'I like the idea of protecting data and secure crutials information so I would like to master cyber security and systems architectur':
    'I like the idea of protecting data and securing crucial information, so I would like to master cyber security and systems architecture.',
  "I'like to work with both back and front aspect of a developpement. I would like to improuve my developer skills as it is one of the most important and fundamental aspect of an IT engeneer.":
    'I like to work with both the back-end and front-end aspects of development. I would like to improve my developer skills, as it is one of the most important and fundamental aspects of an IT engineer.',
  'Aprentice Software ingeneer and application devloper at Epitech':
    'Apprentice Software Engineer and Application Developer at Epitech',
  'pédagogie par projet, web, dev opp, administration systeme, gestion de proget...':
    'pédagogie par projet, web, DevOps, administration système, gestion de projet...',
  // works
  'job aplying sit with node, react and MySQL': 'Job application site with Node, React and MySQL',
  '2D  game using java': '2D game using Java',
  'My portfolio using SCSS React and Sanity': 'My portfolio using SCSS and React',
  // experiences
  'pédagogie par proget ; piscie web, java, adminstration et système ; gestion de proget':
    'pédagogie par projet ; piscine web, java, administration système ; gestion de projet',
  'After the COVID, I returned in my field and worked in a cosmetic lab where I had to develop a good critical look and minde.':
    'After COVID, I returned to my field and worked in a cosmetics lab where I had to develop a good critical eye and mind.',
  'During the COVID pandemic I worked as a PCR analyst, which make me learn a lot about biology as I had to interpret the PCR test I had run in order to determine the presence of the virus. It was a teamwork and a rotating shift one. Giving the circumstances there were a lot of work so I get to learn how to work hard, fast and how to be precise to avoid contamination.':
    'During the COVID pandemic I worked as a PCR analyst, which made me learn a lot about biology as I had to interpret the PCR tests I had run in order to determine the presence of the virus. It was a teamwork and rotating-shift job. Given the circumstances, there was a lot of work, so I got to learn how to work hard, fast and how to be precise to avoid contamination.',
  "Working at Häagen-Dazs for a summer, I learned to work with clients, to handle my stress and to work under pressure. As it was my first job, I've learned a lot about responsibilities, punctuality and working with other.":
    "Working at Häagen-Dazs for a summer, I learned to work with clients, to handle my stress and to work under pressure. As it was my first job, I learned a lot about responsibilities, punctuality and working with others.",
  'La Martiniquaise This was an internship I had during my cursus as a chemist, where I could create spirits and run tests on them. I learned how to manage a project, to be autonomous and organized.':
    'This was an internship I had during my studies as a chemist, where I could create spirits and run tests on them. I learned how to manage a project, to be autonomous and organized.',
};
const usedFixes = new Set();
const fix = (s) => {
  if (typeof s !== 'string' || !(s in TEXT_FIXES)) return s;
  usedFixes.add(s);
  return TEXT_FIXES[s];
};

const { result: docs } = JSON.parse(await readFile(EXPORT_PATH, 'utf8'));
const assets = new Map(docs.filter((d) => d._type === 'sanity.imageAsset').map((a) => [a._id, a]));
const byType = (t) => docs.filter((d) => d._type === t); // export order = _id order = previous query order

const exists = (p) => access(p).then(() => true, () => false);
async function download(url, dest) {
  if (await exists(dest)) return;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  console.log('  downloaded', path.relative(ROOT, dest));
}

// 1. Download every image asset as <assetId>.<ext>
await mkdir(IMAGES_DIR, { recursive: true });
console.log(`Downloading ${assets.size} images...`);
for (const a of assets.values()) {
  await download(a.url, path.join(IMAGES_DIR, `${a.assetId}.${a.extension}`));
}

// 2. Image field -> local path. A crop set in the CMS was applied by the old
//    image URL builder, so fetch the same cropped rendition to keep the look.
async function localImage(field) {
  const ref = field?.asset?._ref;
  const a = assets.get(ref);
  if (!a) throw new Error(`Missing image asset ${ref}`);
  const file = `${a.assetId}.${a.extension}`;
  const c = field.crop;
  if (!c || (!c.left && !c.right && !c.top && !c.bottom)) return `/images/${file}`;
  const { width: w, height: h } = a.metadata.dimensions;
  const left = Math.round(c.left * w);
  const top = Math.round(c.top * h);
  const rw = Math.round(w - c.right * w - c.left * w);
  const rh = Math.round(h - c.bottom * h - c.top * h);
  const cropped = `${a.assetId}-crop.${a.extension}`;
  await download(`${a.url}?rect=${left},${top},${rw},${rh}`, path.join(IMAGES_DIR, cropped));
  return `/images/${cropped}`;
}

// 3. Build data.json (no contact messages, no CMS metadata)
const data = {
  works: await Promise.all(byType('works').map(async (w) => ({
    title: fix(w.title),
    description: fix(w.description),
    tags: w.tags,
    ...(w.codeLink ? { codeLink: w.codeLink } : {}),
    imgUrl: await localImage(w.imgUrl),
  }))),
  skills: await Promise.all(byType('skills').map(async (s) => ({
    name: s.name,
    bgColor: s.bgColor,
    icon: await localImage(s.icon),
  }))),
  abouts: await Promise.all(byType('abouts').map(async (a) => ({
    title: fix(a.title),
    description: fix(a.description),
    imgUrl: await localImage(a.imgUrl),
  }))),
  experiences: byType('experiences').map((e) => ({
    year: e.year,
    works: e.works.map((w) => ({ name: fix(w.name), company: w.company, desc: fix(w.desc) })),
  })),
};

await mkdir(path.dirname(DATA_FILE), { recursive: true });
await writeFile(DATA_FILE, JSON.stringify(data, null, 2) + '\n');
console.log(`Wrote ${path.relative(ROOT, DATA_FILE)}:`,
  Object.entries(data).map(([k, v]) => `${k}=${v.length}`).join(', '));

// Warnings
const unused = Object.keys(TEXT_FIXES).filter((k) => !usedFixes.has(k));
if (unused.length) console.warn('WARN: text fixes not applied:\n ', unused.join('\n  '));
const links = {};
for (const w of data.works) if (w.codeLink) (links[w.codeLink] ??= []).push(w.title);
for (const [link, titles] of Object.entries(links)) {
  if (titles.length > 1) console.warn(`WARN: same codeLink for ${titles.join(' / ')}: ${link}`);
}
