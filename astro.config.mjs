import { defineConfig } from 'astro/config';

const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo && repo.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

const SITE = owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost:4321';
const BASE = repo && !isUserSite ? `/${repo}` : '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  markdown: {
    shikiConfig: { theme: 'github-dark-dimmed' },
  },
});
