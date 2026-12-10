# SolidJS userscript template

A TypeScript template for building browser userscripts with SolidJS, Vite and Tailwind CSS. The included countdown is an example: replace it with your own interface.

## Getting started

Install [Bun](https://bun.sh/) 1.4.5 or newer and Node.js (required by some CLI tools; use Node 22.12+ or 24+ for Vite).

```sh
git clone https://github.com/Ferhatduran55/solidjs-userscript.git
cd solidjs-userscript
bun install --frozen-lockfile
bun run dev:ui
```

The Vite server previews the demo in a normal page with hot reload. It does not emulate a userscript manager. To try it on a real site, run `bun run build` and install `dist/index.user.js` in a userscript manager such as Tampermonkey. Rebuild after changes. `bun run dev` creates an unminified userscript for debugging; it is not a watch process.

## Customize

- Edit the `userscript.meta` fields in `package.json`, especially `name`, `namespace`, `description`, and `match`. Narrow `match` to the intended sites before installing: the default targets broadly.
- Write your Solid components in `src/`; `src/index.tsx` mounts the demo on the document body. Adapt the mount point to your target website to avoid interfering with existing content.
- CSS is bundled into the script and injected through `GM_addStyle` (or `GM.addStyle` when available), with a normal style element as fallback. Keep the corresponding grant if using the manager API. Tailwind's preflight styles affect the host page; consider scoping or disabling them for your script.
- Configure aliases and build behavior in `vite.config.ts`; userscript headers and output paths are managed by [userscript-builder](https://github.com/va4ok/userscript-builder).

## Commands

| Command                                                    | Purpose                                                                               |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `bun run dev:ui`                                           | Start the browser preview                                                             |
| `bun run dev`                                              | Type-check and create an unminified userscript                                        |
| `bun run build`                                            | Type-check and create `dist/index.user.js`                                            |
| `bun run typecheck`                                        | Check TypeScript types                                                                |
| `bun run lint` / `bun run lint:fix`                        | Check / fix lint issues                                                               |
| `bun run format` / `bun run format:check`                  | Format / check formatting                                                             |
| `bun run clean`                                            | Remove generated output                                                               |
| `bun run release:bugfix`, `release:minor`, `release:major` | Build a versioned release under `release/`; the builder also updates package metadata |

See [CONTRIBUTING.md](CONTRIBUTING.md) for development checks. Licensed under [GPL-3.0](LICENSE).
