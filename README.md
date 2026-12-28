# Hardik Narkhede · Field Log

My portfolio site, built with [Astro](https://astro.build).

## Run locally

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

## Edit

| What | File |
| --- | --- |
| Name, intro, header links, footer, socials | `src/data/site.ts` |
| Projects (file order is page order, `featured: true` shows on home) | `src/data/projects.ts` |
| Jobs | `src/data/experience.ts` |
| Home page sections | `src/data/home.ts` |
| Images and videos | `public/media/` |
| Colours and layout | `src/styles/global.css` |
| Background and palettes | `public/scripts/field-log.js` |

## Layout

```text
public/        images, videos, background script
src/
  components/  cards, filters, sections
  data/        site text, projects, jobs
  layouts/     header and footer
  pages/       home, projects, 404
  styles/      all CSS
.github/       deploy workflow
```
