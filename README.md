# Rick and Morty Characters

A single-page app that shows characters from the [Rick and Morty API](https://rickandmortyapi.com/documentation).
Built with Nuxt 3, Nuxt UI, Pinia and TypeScript.

## Pages

| URL               | What it shows                                                     |
| ----------------- | ----------------------------------------------------------------- |
| `/`               | Character cards with a species filter, name search and pagination |
| `/characters/:id` | One character with the last known location and first episode      |
| `/favourites`     | Cards saved in Local Storage, or "no cards"                       |

## Run it

```bash
npm install
npm run dev        # http://localhost:4000
npm test
npm run lint
npm run typecheck
npm run generate   # static files in .output/public
```

## Structure

- `app/stores` – Pinia stores: the current character list and the favourites
- `app/composables` – business logic used by the pages and components
- `app/utils` – API requests, types and constants
- `app/components`, `app/pages` – UI
- `tests` – unit tests and tests of the whole app

## Good to know

- The filters and page number are kept in the URL, so a refresh, the Back button and shared links all work.
- The API limits the number of requests, and flipping through pages quickly can reach that limit.
  Failed requests and images are retried automatically with growing delays.
- The API matches species by part of the word, so "Human" also returns "Humanoid" characters.
- The API cannot list species, so the filter options are defined in `app/utils/constants.ts`.

## Deploy

Run `npm run generate` and publish `.output/public` to any static host. All URLs must fall back
to `index.html`; `public/_redirects` already does this for Netlify.
