# RDR Technology | Creative studio

React JSX and Vite frontend inspired by https://www.desgromedia.com/. This is a standalone build. The original archive did not include src or public. The agency copy, example projects and team roles are illustrative.

## Local setup

Use Node.js 22.12+ or Node 24. Open a terminal in the extracted folder containing package.json.

```sh
npm ci
npm run dev
```

Run npm run lint and npm run build for a production check. Run npm run preview to serve the compiled site. Publish dist at the domain root and configure your host to serve index.html on unmatched routes. A Netlify-style rewrite is included.

## Before publishing

- Edit src/data/site.js for services, projects, news, team roles and settings. Add the recipient addresses to email and careersEmail. Set instagram, whatsapp and linkedin to complete URLs. Blank social links are hidden.
- /get-started and /careers#apply prepare drafts locally. The visitor must send the draft in an email client. There is no submission API, storage or automatic delivery.
- Replace sample portraits, campaign examples, role labels, studio photos, sample statistics and the silent reel with approved material. The stock models do not represent actual staff or customers. See PHOTOS.md for photo sources. The brand images came from RDR Technology.pdf.
- The home page uses a creative community gallery in place of client endorsements. Supply verified testimonials before adding any client claims.
- Replace the white symbol in public/favicon.svg with the final logo if needed.

## Code map

- src/main.jsx and src/App.jsx handle React startup, hash navigation and page routes.
- src/pages contains Home, About, Careers and NotFound.
- src/components contains the navigation, hero, moving photo strips and reel, team carousel, gallery dialogs, news slider, forms and footer.
- src/effects/stars.js loads Three.js separately. Rendering stops offscreen. CSS provides a fallback if WebGL is missing.
- src/styles/site.css contains font imports, theme variables, layouts, animations and responsive rules.
- public contains the local images and reel. Fonts are bundled by Vite.
