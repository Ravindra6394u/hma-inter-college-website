# H.M.A. Inter College, Harraiya, Basti — Official Informational Website

Official, responsive, informational React website for **H.M.A. Inter College (College of Science)**, Harraiya, Basti, Uttar Pradesh, India.

> **Important Scope Note:** This project intentionally contains **no backend, database, login system, payment gateway, or CI/CD configuration** (no GitHub Actions, no YAML pipelines, no Vercel deployment automation). CI/CD will be introduced separately after website development, content approval, and testing are completed.

## Institutional Details Used

| Field | Value |
| --- | --- |
| Official Name | H.M.A. INTER COLLEGE (`एच.एम.ए. इण्टर कालेज`) |
| Subtitle | College of Science (`कॉलेज ऑफ साइंस`) |
| Location | Harraiya, Basti, Uttar Pradesh, India |
| Board | Uttar Pradesh Madhyamik Shiksha Parishad (UP Board)* |
| Classes | 6th to 12th (Co-educational) |
| Intermediate Streams | Science and Arts |
| Established | 2010 |
| Principal | KN VERMA |
| Official Phone | +91 9453415550 |
| Official Email | `[EMAIL NOT PROVIDED]` |

*\*Official UP Board affiliation code, current admission availability, and stream-wise subject lists are clearly marked for confirmation with the college administration before publication.*

## Tech Stack

- **React 18** — UI components & pages
- **Vite 6** — Development server and production bundler
- **Tailwind CSS 3** — Responsive styling and design tokens (Navy Blue, White, Golden Yellow + subtle heritage maroon inspired by the college logo)
- **React Router 7** — Client-side navigation across all 10 pages
- **Lucide React** — Accessible icons
- **Google Fonts** — `Poppins` (headings), `Inter` (body), `Noto Sans Devanagari` (Hindi)

## Project Structure

```text
mySchoolproject/
├── public/
│   ├── favicon.png                 # Extracted from college logo
│   ├── logo.png                    # Actual college emblem extracted from poster
│   └── images/
│       ├── campus/
│       │   └── campus-main.jpg     # Actual main campus building photograph
│       ├── faculty/                # Add approved faculty photos here
│       ├── events/                 # Add approved event photos here
│       └── facilities/             # Add approved facility photos here
├── src/
│   ├── components/
│   │   ├── FacultyCard.jsx
│   │   ├── Footer.jsx
│   │   ├── GalleryCard.jsx
│   │   ├── Hero.jsx
│   │   ├── InfoCallout.jsx
│   │   ├── LightboxModal.jsx
│   │   ├── Navbar.jsx
│   │   ├── NoticeCard.jsx
│   │   ├── PageHeader.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   ├── academics.js
│   │   ├── achievements.js
│   │   ├── college.js
│   │   ├── facilities.js
│   │   ├── faculty.js
│   │   ├── gallery.js
│   │   └── notices.js
│   ├── hooks/
│   │   └── usePageMeta.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Academics.jsx
│   │   ├── Admissions.jsx
│   │   ├── Faculty.jsx
│   │   ├── Facilities.jsx
│   │   ├── Gallery.jsx
│   │   ├── Notices.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Getting Started Locally

1. Ensure **Node.js (LTS)** and **npm** are installed:
   ```powershell
   node -v
   npm -v
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the local development server:
   ```powershell
   npm run dev
   ```
4. Build the production bundle:
   ```powershell
   npm run build
   ```
5. Preview the production build locally:
   ```powershell
   npm run preview
   ```

## Updating Official College Content

All editable content is isolated cleanly inside `src/data/`:

- **Contact info, email, social links, map coordinates, Principal message:** `src/data/college.js`
- **Confirmed subject combinations & academic calendar:** `src/data/academics.js`
- **Verified teachers & approved portrait paths:** `src/data/faculty.js` (place photos in `public/images/faculty/`)
- **Official notices & downloadable PDFs:** `src/data/notices.js` (place PDFs in `public/notices/` and set `pdfUrl: '/notices/file.pdf'`, set `isSample: false`)
- **Gallery photos & categories:** `src/data/gallery.js` (place photos in `public/images/campus/` or `public/images/events/`)
- **Campus facility photographs:** `src/data/facilities.js` (place photos in `public/images/facilities/`)
- **Verified achievements & board results:** `src/data/achievements.js`

## Next Steps (When Ready)

1. Replace placeholder items after written confirmation from the college administration.
2. Verify all pages and responsiveness in desktop and mobile browsers (`npm run dev` / `npm run build`).
3. Initialize Git and push to a GitHub repository.
4. Separately learn and configure CI/CD (GitHub Actions + Vercel deployment) once the website is finalized.
