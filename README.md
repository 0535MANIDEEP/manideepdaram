# Manideep Daram - Portfolio

Static single-page portfolio. Deployed to GitHub Pages.

**Live:** https://0535manideep.github.io/manideepdaram/
**LinkedIn:** https://www.linkedin.com/in/manideep-daram/
**GitHub:** https://github.com/0535MANIDEEP

B.Tech CSE Graduate (2024), Vidya Jyothi Institute of Technology, Hyderabad (CGPA 8.53/10). Fresher open to entry-level roles.

## Stack

Vite 8, React 19, Tailwind CSS v4, Motion, Lenis, Phosphor icons. JavaScript with JSX. Deployed as static files by GitHub Actions.

## Local development

```bash
npm install
npm --prefix client install
npm run dev        # http://localhost:5173
```

## Gates

```bash
npm test
npm run build      # static build into client/dist
```

Both run in CI before every deploy.

## Resume request form

The contact form is the main conversion path. It supports two modes:

1. **Hosted endpoint (preferred):** set `VITE_FORM_ENDPOINT` and submissions are POSTed there.
2. **Mail client fallback:** with no endpoint set, the form opens a prefilled `mailto:` to `VITE_OWNER_EMAIL`.

Example `client/.env`:

```env
VITE_FORM_ENDPOINT=https://formspree.io/f/your-form-id
VITE_OWNER_EMAIL=manideepdaram@gmail.com
```

## Content

Editable site content lives in `client/src/data/content.js`.

## Projects

- **Weather App** (React, Open-Meteo API, localStorage) - Live: https://0535manideep.github.io/weather-app-react/ | Repo: https://github.com/0535MANIDEEP/weather-app-react
- **Student Result Calculator** (Python, SQLite) - Repo: https://github.com/0535MANIDEEP/student-result-calculator

## Experience

Frontend Developer Intern, Crystalline Software Technologies, Hyderabad (Dec 2023 to May 2024). Internship.

## Publication

- [FoodForward: An Initiative to Reduce Food Wastage](https://www.jetir.org/papers/JETIR2404570.pdf), JETIR, April 2024. Co-author.
