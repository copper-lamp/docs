# CopperLamp Docs

Static Next.js + Fumadocs MDX site for the [CopperGolem organization](https://github.com/copper-lamp). The public site is at <https://copper-lamp.github.io/docs/>. English is the default; Simplified Chinese uses the `/zh-CN/` prefix.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run types:check
npm run build
npm run test:export
```

GitHub Actions supplies `NEXT_PUBLIC_BASE_PATH` from Pages, normally `/docs`. To reproduce that build locally, set the variable for both `build` and `test:export`. Publish `out/` as a static artifact, retaining `_next/`, `404.html`, and `search-index.json`.

## Content source

Only `content/docs/<locale>/<project>/` is compiled. Supported locales are `en-US` and `zh-CN`; registered projects are `launcher` and `bepack`. Place reviewed `.mdx` or `.md` files there with a `title` in frontmatter. Use lowercase kebab-case filenames and directories and an optional `meta.json` for sidebar order. Keep the same project and relative slug across translations; pages without a matching translation link to the other language's project page. The project landing page is generated, so a top-level project `index.mdx` is reserved.

These directories are for public user guides maintained by the project teams. Do not copy internal engineering notes into them. Project registration, navigation labels, and project links are maintained in `lib/site.ts`.