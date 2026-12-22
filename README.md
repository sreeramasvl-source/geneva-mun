# The Geneva MUN

> *Beyond borders, Beyond differences.*

Editorial website for **The Geneva MUN**, built with React, Vite, and vanilla CSS in a retro burgundy, deep navy, and archival cream palette.

## Pages & Features

- **Home (`/`)**: Hero with Palais des Nations Assembly Hall plate, committees overview (`DISEC`, `UNHRC`, `UNCSW`, `IP`), interactive **Powers on the map** (Natural Earth 1:110m boundaries via `d3-geo` and `topojson-client`), **Step into their shoes** archival portrait strip with visible Wikimedia Commons attributions, and closing callout.
- **Committees (`/committees`)**: Full dossiers with `TBD by Secretariat` placeholders for unfinalized rooms and chairs, plus pre-filtered links into the Prep Hub.
- **Prep Hub (`/prep-hub`)**:
  - **Country Matrix** (`?tab=matrix`): Instant search, committee filter pills, availability filter, delegation tier filter, summary strip, desktop table + mobile stacked cards, empty state with reset, and a pre-filled **Request Portfolio** drawer carrying committee & country to `/register`.
  - **Background Guides** (`?tab=guides`): Committee-organized guide cards with position paper checklists, synced filters, an archival **Reader Drawer** (Mandate, Historical Context, Key Blocs, Guiding Questions), Copy Citation, and graceful PDF pending fallback.
- **Register (`/register`)**: Registration intake form reading `committee` and `country` query parameters.

## Editing Conference Data

- [`src/config/conferenceConfig.json`](src/config/conferenceConfig.json): Organizer-editable site metadata, dates, venue, schedule, navigation, committees, map powers, and Wikimedia Commons photo credits.
- [`src/data/prepHubData.js`](src/data/prepHubData.js): `COUNTRY_MATRIX` and `BACKGROUND_GUIDES` mock data module, structured to swap in Supabase or a CMS later.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Credits & Attribution

- Boundary geometry: [Natural Earth](https://www.naturalearthdata.com/) 1:110m (Public Domain), via `world-atlas`.
- Archival photography: Wikimedia Commons contributors (individual photographer, year, license, and source link are displayed under each photograph and in `src/config/conferenceConfig.json`).
