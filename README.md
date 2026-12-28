# Hardik Narkhede · Field Log

My portfolio site, built with [Astro](https://astro.build). It has a live 3D survey-sweep background, and a light/dark switch.

## Pages

| URL | What it is | Where to edit it |
| --- | --- | --- |
| `/` | Home: hero, then featured projects and all jobs | Section order in `src/data/home.ts`, hero text in `src/data/site.ts` |
| `/projects/` | All projects, with topic filters | `src/data/projects.ts` |
| 404 | Not-found page | `src/pages/404.astro` |

The header, footer and background are shared by every page and live in `src/layouts/BaseLayout.astro`.

## Run it locally

### One-time setup

1. Install Node.js 22.23.4 or newer. Check with `node -v`. If you use nvm, `nvm install` reads the version from `.nvmrc`.
2. Open a terminal in this folder and install the packages:

   ```bash
   npm install
   ```

   This creates `node_modules/`. Run it again whenever `package.json` changes, for example after a `git pull`.

### Start the local server

```bash
npm run dev
```

- Open http://localhost:4321 in your browser.
- Leave the terminal open. Each time you save a file, the page reloads by itself.
- Drafts (posts with `draft: true`) show up here, marked DRAFT.
- Stop the server with `Ctrl+C`.

Useful variations:

| Command | What it does |
| --- | --- |
| `npm run dev -- --host` | Also serves on your local network, so you can open the site on your phone at the address it prints |
| `npm run dev -- --port 3000` | Uses port 3000 instead, if 4321 is busy |
| `npm run build` | Builds the finished site into `dist/`, the same way GitHub Pages will |
| `npm run preview` | Serves the built `dist/` at http://localhost:4321 so you can check it before pushing |

If something looks wrong after an upgrade, delete `node_modules/` and `.astro/`, then run `npm install` again.

## Home page sections

The home page is a list of sections in `src/data/home.ts`. Each line is one section:

```ts
export const homeSections: HomeSection[] = [
  { type: 'featured', code: 'TOP', title: 'Featured projects', more: { label: 'All projects', href: 'projects/' } },
  { type: 'experience', code: 'OPS', title: 'Operations', anchor: 'experience' },
  // { type: 'posts', code: 'LOG', title: 'Latest entries', limit: 3, more: { label: 'All entries', href: 'blog/' } },
];
```

- **Reorder** the lines to reorder the page.
- **Hide** a section by deleting the line or putting `//` in front of it.
- **Repeat** a type if you want it twice, for example two `cards` sections with different titles.
- `code` is the small orange label, `title` the heading, `limit` caps how many entries show, and `more` adds a "see all" link.

The section types, and where their entries come from:

| Type | Shows | Add or edit entries in |
| --- | --- | --- |
| `featured` | Projects with `featured: true` | `src/data/projects.ts` |
| `projects` | All projects, in file order | `src/data/projects.ts` |
| `experience` | Jobs, newest first | `src/data/experience.ts` |
| `posts` | Newest blog posts (skipped when there are none) | `src/content/blog/` |
| `cards` | Your own cards, written right in `home.ts` | the section's `items` list |

### Filters and write-ups

The Projects and Blog pages build their filter buttons from `topics`. Add a topic such as `'IEMs'` to a project in `src/data/projects.ts`, or `topics: [IEMs]` to a post header, and the button appears.

To link a project to its write-up, set `post: '<post-name>'` on it. The link shows once that post is published.

### Highlight a project

In `src/data/projects.ts`, add `featured: true` to a project. Remove it to take the project off the home page. Featured projects keep the order they have in the file.

### Add your own section with no code

Use the `cards` type for anything else, like "Currently", "Talks" or "Awards". Add this to the list in `home.ts` and edit it:

```ts
{
  type: 'cards',
  code: 'NOW',
  title: 'Currently',
  items: [
    { label: 'READING', title: 'A book title', text: 'One line on why.', tone: 2 },
    { label: 'BUILDING', title: 'A side project', text: 'One line on what it does.', tags: ['Astro'], tone: 1 },
  ],
},
```

Each card takes `title` and `text`, plus optional `label`, `tags`, `link` and `tone` (1 = orange, 2 = lime, 3 = sand).

### Add a new kind of section (for later)

If you want a layout the types above can't give you:

1. Put the entries in a new file in `src/data/`, like `projects.ts`.
2. Make a card for one entry in `src/components/`, like `ProjectCard.astro`.
3. Add the new type name to `HomeSection` in `src/data/home.ts`.
4. Add one `if (s.type === '...')` block in `src/pages/index.astro` that loops over your entries.

## Write a post

The blog is switched off for now. To turn it on:

1. Rename `src/pages/_blog/` to `src/pages/blog/`.
2. Add `{ label: 'Blog', href: 'blog/' },` to `nav` in `src/data/site.ts`.
3. Uncomment the `posts` line in `src/data/home.ts`.
4. Remove the `src/content/blog/` line from `.gitignore`, or your posts will not be uploaded. Keep unfinished drafts out of a public repo.

Then:

1. Add a Markdown file to `src/content/blog/`. The file name becomes the URL, so `my-first-post.md` is served at `/blog/my-first-post/`.
2. Start it with this header:

   ```markdown
   ---
   title: My first post
   description: One sentence shown under the title and in the post list.
   date: 2027-01-15
   tags: [Robotics, dVRK]
   draft: false
   ---

   ## First section

   Text goes here.
   ```

3. Write the rest in normal Markdown. `##` and `###` headings fill the "On this page" box automatically.

Notes:

- `draft: true` hides a post from the built site but still shows it in `npm run dev`, marked DRAFT.
- For images, put the file next to the post (for example `src/content/blog/transfer-rate.png`) and write `![Description](./transfer-rate.png)`. Astro resizes it and the link works on GitHub Pages.
- If a post's header has a mistake (missing title, bad date), `npm run dev` and `npm run build` print which file and which field.

## Edit the other content

- **Name, hero, footer text, social links, header menu:** `src/data/site.ts`
- **Jobs:** `src/data/experience.ts`. Copy one `{ ... }` block and change the text. `tone` sets its colour.
- **Projects:** `src/data/projects.ts`. Same idea. The order in the file is the order on the page. Add `link: 'https://...'` to make a title clickable, and `featured: true` to show it on the home page.
- **Home page order:** `src/data/home.ts`
- **Colours, fonts, spacing:** the variables at the top of `src/styles/global.css`.
- **Background, palettes, theme switch:** `public/scripts/field-log.js` (plain JavaScript). The site uses the Cobalt palette. Rhine Inverse is also defined there: to use it, change `curPal` to `'rhinev'`.

## Build

```bash
npm run build     # writes the finished site to dist/
npm run preview   # serves dist/ at http://localhost:4321 to check it
```

## Deploy to GitHub Pages

1. Commit your changes and push to the `main` branch:

   ```bash
   git add .
   git commit -m "Describe the change"
   git push -u origin main
   ```

2. Once, in the repo, go to **Settings > Pages** and set **Source** to **GitHub Actions**. A private repo needs a paid or student GitHub plan for this.
3. Every push to `main` now runs `.github/workflows/deploy.yml` and publishes the site.

The address is set automatically from the repo name in `astro.config.mjs`:

- Repo named `<you>.github.io` → `https://<you>.github.io/`
- Any other name, like `field-log` → `https://<you>.github.io/field-log/`

Commit `package-lock.json`, since the deploy step installs from it.

### Custom domain

Add the domain under **Settings > Pages**, then in `astro.config.mjs` replace the `SITE` and `BASE` lines with:

```js
const SITE = 'https://example.com';
const BASE = '/';
```

## Project layout

```text
public/
  favicon.svg
  scripts/field-log.js     3D background, theme switch and colour palettes
src/
  components/              Cards, sections, section headings, social icons
  content/blog/            Blog posts (Markdown)
  content.config.ts        The fields a post header can have
  data/                    Site text, home sections, experience, projects
  layouts/BaseLayout.astro Header, footer and background for every page
  lib/                     Small helpers: post list, dates, links
  pages/                   One file per page; blog/[...slug].astro renders each post
  styles/global.css        All styles
.github/workflows/deploy.yml  GitHub Pages deploy
astro.config.mjs           Site address and base path
```

Internal links go through `url()` from `src/lib/url.ts` so they keep working under a GitHub Pages sub-path. Use it for any new link to another page on the site.

The only npm dependency is `astro`. Fonts load from Google Fonts and three.js r128 loads from cdnjs, as on the original page.
