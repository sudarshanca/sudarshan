import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (path) => readFileSync(join(root, path));
const json = (path) => JSON.parse(read(path));
const profile = json("src/data/profile.json");
const projects = json("src/data/projects.json");
const icons = json("src/data/technology-icons.json");

const cards = [
  { file: "og/home.png", title: profile.name, category: profile.jobTitle, subtitle: profile.socialSubtitle, technologies: profile.socialTechnologies },
  { file: "og/projects.png", title: "Web & Mobile Projects", category: profile.jobTitle, author: profile.name },
  ...projects.map((project) => ({
    file: `og/project/${project.slug}.png`,
    title: project.title,
    category: project.category,
    author: profile.name,
    technologies: project.socialTechnologies ?? project.technologies.slice(0, 4),
    logo: project.image,
  })),
];

const favicons = [
  { file: "icons/favicon-16.png", size: 16 },
  { file: "icons/favicon-32.png", size: 32 },
  { file: "icons/android-192.png", size: 192 },
  { file: "icons/android-512.png", size: 512 },
];

function verifyPng(file, width, height) {
  const path = join(root, "public", file);
  if (!existsSync(path)) throw new Error(`Missing ${file}. Run pnpm generate:social.`);
  const png = readFileSync(path);
  if (png.length < 24 || png.toString("hex", 0, 8) !== "89504e470d0a1a0a" ||
    png.readUInt32BE(16) !== width || png.readUInt32BE(20) !== height) {
    throw new Error(`${file} must be a ${width} × ${height} PNG.`);
  }
  if (png.length > 300 * 1024) throw new Error(`${file} exceeds 300 KB.`);
}

if (process.argv.includes("--check")) {
  for (const { file } of cards) verifyPng(file, 1200, 630);
  for (const { file, size } of favicons) verifyPng(file, size, size);
  process.exit(0);
}

const pathDirectories = (process.env.PATH ?? "").split(delimiter);
const browser = [
  process.env.CHROMIUM_BIN,
  ...[process.env["ProgramFiles(x86)"], process.env.ProgramFiles, process.env.LOCALAPPDATA]
    .filter(Boolean)
    .flatMap((directory) => [
      join(directory, "Microsoft/Edge/Application/msedge.exe"),
      join(directory, "Google/Chrome/Application/chrome.exe"),
    ]),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  ...pathDirectories.flatMap((directory) => ["chromium", "google-chrome", "microsoft-edge"].map((name) => join(directory, name))),
].find((path) => path && existsSync(path));

if (!browser) throw new Error("Set CHROMIUM_BIN to the path to Chrome, Chromium or Edge.");

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function dataUrl(path, type) {
  return `data:${type};base64,${read(path).toString("base64")}`;
}

const monogram = dataUrl("src/app/icon.svg", "image/svg+xml");
const font = dataUrl("src/app/fonts/Geist-Variable.woff2", "font/woff2");
const sprite = read("public/images/technology-icons.svg").toString();
const domain = new URL(profile.siteUrl).hostname;

function cardMarkup({ title, category, subtitle, author, technologies = [], logo }) {
  const branding = logo
    ? `<div class="logo"><img src="${dataUrl(`public${logo}`, "image/webp")}" alt=""></div>`
    : logo === undefined ? `<img class="monogram" src="${monogram}" alt="">` : "";
  const pills = technologies.map((technology) => {
    const id = icons[technology.toLowerCase()] ?? "code";
    return `<span class="pill"><svg aria-hidden="true"><use href="#${id}" /></svg>${escapeHtml(technology)}</span>`;
  }).join("");

  return `<!doctype html><html lang="en"><meta charset="utf-8"><style>
    @font-face { font-family: Geist; src: url(${font}) format("woff2"); font-weight: 100 900; }
    * { box-sizing: border-box; }
    html, body { margin: 0; background: #000; color: #f7f7f7; }
    main { width: 1200px; height: 630px; position: relative; text-align: center; font-family: Geist, sans-serif; }
    .sprite { position: absolute; width: 0; height: 0; overflow: hidden; }
    .monogram, .logo { position: absolute; top: 80px; left: 50%; transform: translateX(-50%); }
    .monogram { width: 84px; height: 84px; }
    .logo { display: grid; place-items: center; width: 124px; height: 88px; padding: 6px; background: #fff; border-radius: 12px; }
    .logo img { width: 100%; height: 76px; object-fit: contain; }
    .identity { position: absolute; inset: 191px 82px auto; }
    h1 { margin: 0; font-size: 66px; font-weight: 650; letter-spacing: -.058em; line-height: 1.08; }
    h2 { margin: 12px 0 0; font-size: 34px; font-weight: 510; line-height: 1.18; letter-spacing: -.035em; color: #c3c3c3; }
    p { margin: 14px 0 0; font-size: 23px; color: #969696; }
    .technologies { position: absolute; top: 410px; inset-inline: 82px; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; }
    .pill { display: flex; align-items: center; gap: 8px; border: 1px solid #333; border-radius: 999px; padding: 8px 13px; color: #c3c3c3; font-size: 18px; font-weight: 500; line-height: 23px; }
    .pill svg { width: 19px; height: 19px; }
    .footer { position: absolute; inset: auto 82px 75px; color: #969696; font-size: 19px; line-height: 26px; }
    .author { color: #c3c3c3; }
    .separator { margin: 0 12px; color: #626262; }
    .project .identity { top: 198px; }
    .project .technologies { top: 375px; }
    .without-logo .identity { top: 163px; }
    .without-logo .technologies { top: 340px; }
  </style><main class="${logo !== undefined ? "project" : ""} ${logo === "" ? "without-logo" : ""}">
    <div class="sprite">${sprite}</div>${branding}
    <div class="identity"><h1>${escapeHtml(title)}</h1><h2>${escapeHtml(category)}</h2>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}</div>
    ${pills ? `<div class="technologies">${pills}</div>` : ""}
    <div class="footer">${author ? `<span class="author">${escapeHtml(author)}</span><span class="separator">·</span>` : ""}${escapeHtml(domain)}</div>
  </main></html>`;
}

const temp = mkdtempSync(join(tmpdir(), "portfolio-social-"));
try {
  const chromium = (input, args) => {
    const result = spawnSync(browser, [
      "--headless=new", "--disable-gpu", "--disable-lcd-text", "--hide-scrollbars", "--no-first-run",
      `--user-data-dir=${join(temp, "browser")}`, "--force-device-scale-factor=1",
      "--virtual-time-budget=1500", ...args,
      pathToFileURL(input).href,
    ], { encoding: "utf8", timeout: 30_000, windowsHide: true });
    if (result.error || result.status !== 0) throw new Error(result.error?.message ?? result.stderr);
    return result.stdout;
  };

  const save = (file, png, width, height) => {
    const output = resolve(root, "public", file);
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, png);
    verifyPng(file, width, height);
    console.log(`${file} (${Math.ceil(png.length / 1024)} KB)`);
  };

  const input = join(temp, "image.html");
  const screenshot = join(temp, "screenshot.png");
  for (const card of cards) {
    writeFileSync(input, cardMarkup(card));
    chromium(input, ["--window-size=1200,630", `--screenshot=${screenshot}`]);
    save(card.file, readFileSync(screenshot), 1200, 630);
    rmSync(screenshot);
  }

  writeFileSync(input, `<!doctype html><body><script>
    const icon = new Image();
    icon.onload = () => {
      for (const size of ${JSON.stringify(favicons.map(({ size }) => size))}) {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        canvas.getContext('2d').drawImage(icon, 0, 0, size, size);
        const item = document.createElement('div');
        item.id = 'png-' + size;
        item.textContent = canvas.toDataURL().split(',')[1];
        document.body.append(item);
      }
    };
    icon.src = '${monogram}';
  </script></body>`);
  const document = chromium(input, ["--dump-dom"]);
  for (const { file, size } of favicons) {
    const base64 = document.match(new RegExp(`<div id="png-${size}">([\\w+/=]+)</div>`))?.[1];
    if (!base64) throw new Error(`Failed to render ${file}.`);
    save(file, Buffer.from(base64, "base64"), size, size);
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
