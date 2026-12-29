# bifunctional

Website for [Bifunctional Labs Co](https://bifunctional.xyz), a Berlin-based freelance studio. Built with [Astro](https://astro.build) and deployed to GitHub Pages.

This repository also hosts the separately bounded [Bifunctional organization MCP control plane](mcp/README.md). The MCP service is not included in the public Astro build and indexes only documentation roots explicitly allowlisted in its registry.

## Local development

```bash
npm install
npm run dev        # → http://localhost:4321/
npm run build      # Static output → dist/
npm run preview    # Preview the built output locally
```

## Deployment

Every push to **main** automatically builds and deploys to GitHub Pages via `.github/workflows/deploy.yml`. The live site is at [bifunctional.xyz](https://bifunctional.xyz).

## Project structure

```
src/
  layouts/
    BaseLayout.astro              - shared shell: <head>, fonts, Alpine.js CDN, footer
    ProjectShell.astro            - shell for /projects/ and project pages
    ProjectLayout.astro           - one project page
  data/
    projects.js                   - facts for every project
  pages/
    index.astro                   - homepage (hero, services, bios, projects, expeditions teaser)
    expeditions/
      index.astro                 - expeditions listing page
      innsbruck.astro             - Into the Alps: Innsbruck (Oct 2021)
      salzburg.astro              - Into the Alps: Salzburg (Oct 2021)
      verona.astro                - Verona: Of Bridges & Brawls (Oct 2020)
    projects/
      index.astro                 - projects listing page
      visual-shahnameh.astro      - The Visual Shahnameh (Dec 2026)
    posts/
      travelblogpost.astro        - Bangkok Airwaves (Mar 2019)
    privacy-policy/index.astro
    legal-notice/index.astro
    impressum/index.astro
  components/
    SiteFooter.astro
    BrowserFrame.astro            - a screenshot in a window frame, used by project pages
  theme/
    tokens.css                    - design tokens (CSS variables, reference only)
    global.css                    - global style reference
skills/
  diagram-design/                 - vendored editorial diagram skill with Bifunctional skin
diagrams/                         - working area for generated diagram HTML/SVG/PNG
commands/export-diagram.md        - diagram export command definition
.codex-plugin/plugin.json         - project-local plugin manifest
public/
  assets/
    bifunctional.pdf              - images are not here, see "Images and assets"
.github/workflows/deploy.yml      - CI/CD pipeline
mcp/                              - Go MCP server and repository control plane
colabspace/org/                   - OKF organization standards and policy
```

## Diagram system

The project-local `diagram-design` plugin is inherited from [Cathryn Lavery's diagram-design repository](https://github.com/cathrynlavery/diagram-design) and customized through [`skills/diagram-design/references/style-guide.md`](skills/diagram-design/references/style-guide.md). New diagrams should use that skill and live in `diagrams/` unless they are being published as part of the Astro site. Run `npm run check:diagrams` after changing the branded examples or skin.

## Images and assets

Image assets are served from Cloudflare R2 at `https://media.bifunctional.xyz/` and are not committed to this repository. They are copyright Zubin John and are not covered by any open source licence. The code is open; the photos and brand visuals are not.

## Contributing

See `CONTRIBUTING.md` before making changes. It covers brand context, coding practices, copy style, and commit message conventions.
