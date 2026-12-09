# CodiCal: company website (React front end)

A bilingual Arabic / English marketing website for **CodiCal**, a company that builds digital products for medical clinics and hospitals: medical digital marketing, booking and appointment systems, clinic websites, video consultations, smart scheduling and analytics dashboards.

Public site: [codicalcompany.com](https://codicalcompany.com)

![Home page](docs/1-screenshot-home.png)

## Pages

| Route | Page | What it shows |
| --- | --- | --- |
| `/` | Home | Hero, six service cards, "why choose us", portfolio preview |
| `/about` | About | Company story, values, team |
| `/services` | Services | Detailed service sections with images and a WhatsApp call to action |
| `/packages` | Packages | Pricing tiers in EGP per month with a subscribe button |
| `/portfolio` | Portfolio | Project cards with category filters (analytics, reports, websites, dashboards) |
| `/contact` | Contact | Contact details, WhatsApp link and a message form |
| `/signin`, `/signup` | Auth screens | Client login and registration forms |
| `/dashboard` | Dashboard | Client area UI: project status table, payment history and invoices, notifications, support form, plan upgrade |
| terms pages | Terms consent, Terms and privacy | Legal copy |

## Stack

- React 18 on Create React App (`react-scripts` 5)
- `react-router-dom` 6 for routing
- React Context for the language state (`src/context/LanguageContext.jsx`), Arabic by default, the choice is saved in `localStorage`
- `styled-components` plus `framer-motion` for animations and `react-icons` for icons
- Plain CSS files per page (`Home.css`, `About.css`, `Portfolio.css`, `Contact.css`) on top of a global `index.css`
- `gh-pages` for deployment

## Structure

```
public/            index.html, manifest, robots.txt, favicon
src/
  App.js           routes and layout
  index.js         entry point
  context/         LanguageContext (ar / en)
  components/      Navbar, Footer, ChatBot
  pages/           Home, About, services, packages, portfolio, contact,
                   SignIn, SignUp, Dashboard, TermsConsent, TermsPrivacy
  assets/          logo and illustration images
```

Each page keeps its Arabic and English strings in the same data structure:

```js
{ title: { ar: "تسويق رقمي طبي", en: "Medical Digital Marketing" } }
```

and picks the current language from the context when it renders.

## Run it locally on Windows

1. Install Node.js LTS from [nodejs.org](https://nodejs.org) (or run `winget install OpenJS.NodeJS.LTS` in PowerShell). Check it worked with `node -v` and `npm -v`.
2. Open the project folder in File Explorer, click the address bar, type `cmd` and press Enter. That opens a command prompt already inside the folder.
3. Install the dependencies once:

```bat
npm install
```

4. Start the dev server:

```bat
npm start
```

The site opens at http://localhost:3000 and reloads on save. Stop it with `Ctrl + C`.

5. Build the production bundle when needed:

```bat
npm run build
```

`npm run deploy` builds and pushes `build/` to the `gh-pages` branch.

If PowerShell refuses to run `npm.ps1` with a script execution error, use `npm.cmd install` and `npm.cmd start`, or switch the terminal to Command Prompt as in step 2.

## Notes and current limitations

These are honest notes about the state of the repository, not a feature list.

- The sign in, sign up and dashboard screens are front end only. They hold form state and validate in the browser, but this repo makes no API calls, so there is no real authentication or data behind them.
- The contact form and the floating buttons open WhatsApp with a prefilled message. Nothing is emailed from the app.
- `src/components/ChatBot.jsx` is an empty placeholder component.
- `package.json` still carries an earlier project name (`new_wesite`) and a GitHub Pages `homepage` from an older version, so `npm run deploy` would publish to a gh-pages URL rather than the live domain.
- Hero and portfolio images are hot linked from Unsplash and iStock. The logo files are in `src/assets`.
