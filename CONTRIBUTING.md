# Contributing

1. Install Bun 1.4.5 or newer and a compatible Node.js version (22.12+ or 24+).
2. Run `bun install --frozen-lockfile` and `bun run dev:ui` to preview changes.
3. Before opening a pull request, run:

   ```sh
   bun run format:check
   bun run lint
   bun run build
   ```

   Use `bun run format` and `bun run lint:fix` to resolve automatic formatting and lint issues.

4. Include a description of the change and manual verification steps in your pull request. Do not commit generated `dist/` or `release/` files. Update `bun.lock` whenever dependencies change.
