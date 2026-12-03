# EkShunno — React portfolio

The EkShunno team portfolio, rebuilt with React, Vite, CSS and Lucide React. No component framework is used.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open the address printed by Vite. To build for production, run `npm run build`; serve the generated `dist` folder with `npm run preview` or any static host. Google Fonts requires an internet connection; system fonts are provided as fallbacks.

## Customize content

- Edit `src/data/team.js` to update all team names, roles, responsibilities, biographies, skills, photos and social links. Each record drives both the card and its profile dialog. Empty fields show honest placeholders.
- Place team photos in `public/assets/images/team/` and set `photo` to a path such as `/assets/images/team/kaium.jpg`.
- Set the verified email and organization social URLs in the `contact` object in the same file.
- Edit the React components in `src/components/` for other content. The project is explicitly presented as exploratory, not clinically validated.
- The hero image is in `public/assets/images/`.

The site includes keyboard-accessible native dialogs, mobile navigation, scroll reveals, active section navigation, and reduced-motion support.
