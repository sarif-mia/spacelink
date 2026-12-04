# SpacelinkBD

The SpacelinkBD website: a React app built with Vite and Tailwind CSS.

## Develop

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # serve the production build
```

## Project layout

```
index.html                 Page shell: meta/OG tags, fonts, Speed Insights
public/assets/og-image.png Social preview image (served at /assets/og-image.png)
src/
  main.jsx                 Entry point
  App.jsx                  Page composition (section order)
  index.css                Tailwind layers and base rules
  app.css                  Bangla typography, keyframes, custom classes
  components/              One component per page section
    Header, Hero, WhyUs, Packages, MediaPortal, Coverage,
    Services, Payment, Contact, Footer, WhatsAppButton
  i18n/translations.js     All UI text in English (en) and Bangla (bn)
  i18n/LanguageContext.jsx Language state: useLanguage() -> { lang, setLang, tr, bnN }
  data/packages.js         Internet packages (name, speed, price, colours)
  data/contact.js          Contact numbers, email and links
  hooks/useTypewriter.js   Typing animation for the payment number
  lib/externalLinks.js     Opens external, tel: and mailto: links in a new tab
  assets/                  Logo and payment QR codes
```

To change text, edit `src/i18n/translations.js` and update both `en` and `bn`.
To change prices or speeds, edit `src/data/packages.js`.

## Deploy to Vercel

`vercel.json` sets the Vite framework preset, `npm run build` as the build command
and `dist` as the output directory, so a push to the connected repository
deploys the site.
