# Saeed Ullah — SQA Engineer Portfolio

A responsive personal portfolio built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build     # outputs static files to dist/
npm run preview   # serve the build locally
```

`dist/` uses relative asset paths, so it can be deployed to GitHub Pages, Netlify, Vercel, or any static host.

## Editing your details

All personal links live in the `profile` object at the top of `src/main.jsx`
(email, LinkedIn, GitHub, résumé). Empty values are hidden on the page.
To add a résumé, drop the PDF into `public/` and set `resume: './your-file.pdf'`.

## Before publishing

- Confirm you have permission to publicly showcase the Jetzy Select Portal repository.
- Review the linked repository for credentials, tokens, customer data, internal URLs, and proprietary material.
- Add only project details, metrics, and responsibilities you can accurately substantiate.
