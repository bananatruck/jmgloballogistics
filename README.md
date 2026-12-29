# JM Global Logistics

Website for [JM Global Logistics](https://www.jmgloballogistics.co.in/): five pages, a quick quote form, a detailed quote form and a contact form.

This is client work. List it under Experience, not as a software-project bullet.

## Pages

| Path | Page |
| --- | --- |
| `/` | Home: quick quote, reasons, services, process |
| `/about` | About |
| `/services` | Services |
| `/specifications` | Container specs with imperial/metric conversion |
| `/contact` | Contact details and form |

## Run locally

```bash
npm install
cp .env.example .env.local   # then add VITE_WEB3FORMS_ACCESS_KEY
npm run dev
```

Build and test:

```bash
npm run build
npm test        # checks the form code and the built pages in dist/
```

The build writes one HTML file per page, plus `sitemap.xml` and `404.html`, so every address works when opened directly. `dist/` is a build artifact. Do not commit it.

## Environment

| Variable | Purpose |
| --- | --- |
| `VITE_WEB3FORMS_ACCESS_KEY` | Public Web3Forms access key for all three forms. Vite puts it in the client bundle, which is how Web3Forms is designed to work from a static site. |

**Without this variable at build time, no form can send.** Set it in Vercel under Settings > Environment Variables for Production, then redeploy. When sending fails, the forms say so and offer an email with the details filled in.

An older key was committed in source and must be treated as compromised. Rotate it at [web3forms.com](https://web3forms.com), and restrict the new one to `www.jmgloballogistics.co.in` in the dashboard.

## Structure

```
src/
  App.jsx                 shell: header, route, footer, quote dialog
  pages/                  Home, About, Services, Specifications, Contact, NotFound
  ui.jsx                  shared layout and links
  quotes.jsx              quote forms, and what they show when sending fails
  inquiry.js              Web3Forms client
  meta.js                 page titles and descriptions
  data.js                 services, containers, copy
scripts/prerender.mjs     writes the HTML files after the build
test/                     form and page tests
```

## License

Client site. Not licensed for reuse. The fonts in `public/fonts/` are under the SIL Open Font License.
