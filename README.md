# Mohammed Shublaq | Personal Portfolio

My Web Engineering portfolio at KFUPM features two course projects and recent public repositories. Assignment 4 redesigns the homepage around KFUPM Hub, adds an interactive student dashboard concept, and improves keyboard navigation and contact demo wording.

## Run locally

Use **Code → Download ZIP** on the public Assignment 4 repository, or extract the source package. Open the folder that contains `index.html` in VS Code. Run it with the Live Server extension by selecting **Go Live**, or use Python 3:

```sh
python -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/) when using Python. On Windows, use `py -m http.server 8000` if `python` is unavailable. Stop the server with Ctrl+C. No build, API key, or package installation is required.

## Explore the site

- Choose **Explore KFUPM Hub** from the homepage. Read how the team refined its Figma prototype, then switch between **Assignments**, **Announcements**, and **Course files** in the concept demo. The homepage screenshot shows the original Figma sign-in screen. The demo uses illustrative content.
- Choose **All** to compare both projects. The category and sort controls work together, and the project count updates as you filter.
- Use the **Dark theme** switch in the navigation. The site remembers your choice for this browser and address.
- Under **Recent GitHub Repositories**, select a repository to see its source. If the list is unavailable, use **Retry loading repositories** or the permanent GitHub profile link.
- Use the email link for real messages. Use **Check message** to try form validation with sample text. The form is a demo.
- On a keyboard, press Tab to reach **Skip to main content**. Tab to the selected student hub option and use the arrow keys to switch views.

## Project structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page sections, project cards, case study, and contact demo |
| `css/styles.css` | Responsive layout, theme colors, and focus styles |
| `js/theme.js`, `js/script.js` | Theme startup, project controls, GitHub loading, and validation |
| `assets/` | Project previews and favicon |
| `docs/` | Technical documentation, test record, and AI usage reports |
| `presentation/` | Slides and recording guide |

For architecture, deployment, and limitations, see [Technical Documentation](docs/technical-documentation.md). See the [Testing Checklist](docs/testing-checklist.md) for results and remaining checks.

## AI assistance

ChatGPT helped plan the work, draft changes, test the portfolio, and prepare presentation materials. See the [Assignment 4 AI usage report](docs/ai-usage-report.md) for the detailed usage log and review status. Original evidence is prepared separately for Blackboard.
