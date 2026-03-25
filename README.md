# Believe Zhou Portfolio

React and Vite portfolio site for Believe Zhou.

## Stack
- React 18
- Vite 6
- Framer Motion
- Bootstrap 5
- Font Awesome 6

## Project Structure
```text
.
|-- assets/
|   |-- certifications/
|   |-- cv/
|   |-- favicon/
|   `-- images/
|-- src/
|   |-- components/
|   |-- App.jsx
|   |-- index.css
|   `-- main.jsx
|-- index.html
`-- package.json
```

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

The deployable output is generated in `dist/`.

## Deployment Notes
- Deploy the contents of `dist/` to any static host such as Netlify, Vercel, GitHub Pages, or cPanel hosting.
- `netlify.toml` and `vercel.json` explicitly point both platforms to `npm run build` and the `dist/` output directory.
- Keep local-only folders out of source control and deployment inputs, especially `node_modules/`, `venv/`, `.vscode/`, `.vercel/`, `.netlify/`, and generated `dist/`.
- For Netlify or Vercel, deploy from the project root and let the platform run `npm run build`. For manual static hosting, upload only the built `dist/` files.
- The contact form is configured to submit through `formsubmit.co` to `believezhou200@gmail.com`.
- Some visual assets use external CDNs. The UI now includes fallbacks for those remote images so the layout remains intact if any external image fails to load.

## Content Configuration
- GitHub profile links point to `https://github.com/Bel24-boss`.
- Resume downloads from `assets/cv/Bel_Resume.pdf`.
- Certification files are served from `assets/certifications/`.
- Portrait image is loaded from `assets/images/portrait/profile.jpg`.

## Quality Checks
```bash
npm run lint
npm run build
```

## Known Non-Blocking Warnings
- Vite shows `framer-motion` package warnings about ignored `"use client"` directives during build. The build still completes successfully and the site remains deployable.
