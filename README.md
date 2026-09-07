# JM Global Logistics

Production website for [JM Global Logistics](https://www.jmgloballogistics.co.in/) — a five-page React/Vite marketing site with quote and tracking flows.

This is client work. List it under Experience, not as a software-project bullet.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home — hero, quote panel, network, service preview |
| `/about` | About |
| `/services` | Services |
| `/specifications` | Container specs with imperial/metric conversion |
| `/contact` | Contact form |

## Run locally

```bash
npm install
cp .env.example .env.local   # then add VITE_WEB3FORMS_ACCESS_KEY
npm run dev
```

Open the local URL Vite prints.

```bash
npm run build
npm run preview
```

`dist/` is a build artifact. Do not commit it.

## Environment

| Variable | Purpose |
| --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Public Web3Forms access key for the quote and contact forms. Vite inlines it into the client bundle, which is how Web3Forms is designed to work from a static site. |

The previous key was committed in source and must be treated as compromised. Rotate it at [web3forms.com](https://web3forms.com), then put the new value in `.env.local` (local) and in the host's build environment (production). Restrict the key to `www.jmgloballogistics.co.in` in the dashboard.

## Structure

```
src/
  App.jsx                 shell: header, route, footer, quote modal
  pages/                  Home, About, Services, Specifications, Contact
  ui.jsx                  shared layout and chrome
  quotes.jsx              quote panel and modal
  inquiry.js              Web3Forms client
  data.js                 services, containers, copy
```

## License

Client site. Not licensed for reuse.
