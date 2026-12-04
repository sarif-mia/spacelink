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
index.html                 Page shell: SEO/OG tags, business JSON-LD, fonts, Speed Insights
public/                    Served as-is: og-image, favicons, robots.txt, sitemap.xml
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
  data/contact.js          ALL phone numbers, WhatsApp, email, map and links
  hooks/useTypewriter.js   Typing animation for the payment number
  lib/externalLinks.js     Opens external, tel: and mailto: links in a new tab
  lib/random.js            Stable pseudo-random values for decorative stars/skyline
  assets/                  Logo and payment QR codes
```

To change text, edit `src/i18n/translations.js` and update both `en` and `bn`.
To change prices or speeds, edit `src/data/packages.js`.
To change a phone number, email or link, edit `src/data/contact.js` — every
button and label that shows it updates. (Numbers that appear inside sentences,
such as the form's success message, live in `translations.js`.)

## Deploy to Vercel

`vercel.json` sets the Vite framework preset, `npm run build` as the build command
and `dist` as the output directory, so a push to the connected repository
deploys the site.
