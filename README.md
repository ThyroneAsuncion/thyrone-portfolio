# Thyrone Asuncion | Portfolio

Personal portfolio website of Thyrone Asuncion, a 3rd-year BS Information Technology student at New Era University and aspiring developer.

**Live site:** [thyrone-portfolio-gold.vercel.app](https://thyrone-portfolio-gold.vercel.app)

## Sections

- **Home**: introduction and quick links
- **About**: short background
- **Projects**: horizontal slider of folder-style cards. Clicking a card opens a modal with the project details, technologies, contributions, links, and a screenshot gallery with pagination
- **Skills**: skills and technologies grouped by category
- **Education**: school and degree
- **Contact**: email, LinkedIn, and GitHub

Also includes a page loader, a back-to-top button, and keyboard support in the project modal (Esc to close, left and right arrow keys to change screenshots).

## Built With

- [React](https://react.dev/) (with [Vite](https://vite.dev/))
- [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)

## Getting Started

```bash
# Clone the repository
git clone https://github.com/ThyroneAsuncion/thyrone-portfolio.git
cd thyrone-portfolio

# Install dependencies
npm install

# Start the dev server
npm run dev
```

To create a production build and preview it locally:

```bash
npm run build
npm run preview
```

## Project Structure

```
public/
  images/          School image
  screenshots/     Project screenshots
  logo.svg         Logo and favicon
src/
  components/      Page sections and UI components
  data/            All the content of the site
  App.jsx
  index.css
index.html
```

## Updating the Content

The text on the site comes from the files in `src/data/`, so there is no need to edit the components:

| File | What it controls |
| --- | --- |
| `personalInfo.js` | Name, role, school, email, GitHub, LinkedIn |
| `projects.js` | Projects, technologies, links, and screenshot paths |
| `skills.js` | Skills per category |
| `education.js` | Education entries |
| `certifications.js` | Certifications (the section stays hidden while the list is empty) |

To add a project, add a new entry in `projects.js` and put its screenshots in `public/screenshots/`.

## Contact

- Email: thyrone.asuncion17@gmail.com
- GitHub: [@ThyroneAsuncion](https://github.com/ThyroneAsuncion)