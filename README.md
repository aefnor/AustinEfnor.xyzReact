# Austin Efnor

Personal portfolio built with React 16 and Vite. Use Node.js 22.12 or newer
(supported versions are listed in `package.json`).

## Development

Run `yarn install`, then `yarn start`.
Open the local URL printed by Vite, normally http://localhost:3000.
`yarn dev` is an alias for `yarn start`.

## Checks and production

- `yarn test`: run the existing render smoke test with Vitest and jsdom.
- `yarn test:watch`: watch tests while developing.
- `yarn build`: generate the production site in `build/`.
- `yarn preview`: serve the production build locally.
- `yarn deploy`: build and publish `build/` to GitHub Pages.

The site keeps hash routing and the custom domain in `public/CNAME`.
Vite copies public assets into the build. The root `index.html` is the entry
point; React components use `.jsx` files and the classic JSX runtime.
Client environment variables use `import.meta.env.VITE_*`; these are public. Vite
uses the root path, which matches the custom domain configured by `CNAME`.

The old Create React App offline cache is retired by `public/service-worker.js`.
Keep that file available for returning visitors; the app no longer caches itself
for offline use. React, Material UI, and the router retain their existing versions.
