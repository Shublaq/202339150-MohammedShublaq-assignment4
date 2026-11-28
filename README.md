# Mohammed Shublaq | Personal Portfolio

My Web Engineering portfolio at KFUPM features a JavaFX room booking application, a Figma prototype for KFUPM Hub, and three selected coursework links. Assignment 4 uses a Bento Lab layout, with separately sized tiles for the introduction, skills, and about section.

## Run locally

Use **Code → Download ZIP** on the Assignment 4 repository, or extract the source package. Open the folder that contains `index.html` in VS Code. Select **Go Live** with the Live Server extension, or run this in a terminal in the same folder:

```sh
python -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). On Windows, use `py -m http.server 8000` if `python` is unavailable. Stop Python’s server with Ctrl+C. The site uses static HTML, CSS, and JavaScript and needs no build step or API key.

## Explore the site

- Toggle the sun and moon control to switch themes. The blue hero becomes pale periwinkle in dark mode, and the page changes to navy. Your browser remembers the setting.
- Select **Figma**, **Java**, or **JavaFX** in Skills to jump to the corresponding featured project. Selecting HTML or JavaScript leads to its coursework card.
- Use the category and sort controls under Projects to explore both projects. Filtering preserves the selected sort option.
- GitHub coursework lists the three selected repositories. Access may depend on your GitHub account and course permissions.
- Use the email link for real messages. The contact form checks sample input locally.
- With a keyboard, Tab to **Skip to main content** or any visible link or control. Motion follows the system’s reduced-motion setting.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Introduction, skills, projects, coursework links, and contact |
| `css/styles.css` | Layout, themes, and motion |
| `js/theme.js`, `js/script.js` | Startup theme, filters, navigation, and validation |
| `assets/` | Original project screenshots, icons, and local font |
| `docs/` | Technical documentation, verification, and AI usage |
| `presentation/` | Slides and recording guide |

See [Technical Documentation](docs/technical-documentation.md) and [Testing Checklist](docs/testing-checklist.md).

## AI assistance

ChatGPT helped review design options, implement the approved design, and prepare verification and presentation material. See the [Assignment 4 AI usage report](docs/ai-usage-report.md). Original evidence goes in the separate Blackboard ZIP.

## Live site

[Open the portfolio](https://shublaq.github.io/202339150-MohammedShublaq-assignment4/)
