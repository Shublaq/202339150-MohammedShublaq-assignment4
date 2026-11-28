# Mohammed Shublaq | Personal Portfolio

A responsive personal portfolio created for SWE 363, Web Engineering at KFUPM. It presents my projects, technical skills, and selected coursework in a Bento Lab layout.

**Student** Mohammed Shublaq · **ID** 202339150

[View the live portfolio](https://shublaq.github.io/202339150-MohammedShublaq-assignment4/)

## Project overview

Assignment 4 builds on my earlier portfolio assignments with a redesigned homepage, light and dark themes, skill shortcuts, responsive tiles, and presentation materials. The site brings together two projects and three selected Web Engineering labs.

![Portfolio project preview](assets/images/kfupm-hub.webp)

## Features

- Bento layout with introduction, university, skills, and about tiles.
- Light and dark themes, initialized from a saved choice or system preference.
- Theme persistence using browser local storage when available.
- Project filters for All, Java, and UI/UX, plus title sorting and a result count.
- Skill shortcuts that reveal the relevant project and navigate to it.
- Links to selected HTML, JavaScript, and React coursework.
- Contact form validation with clear feedback and an email link.
- Responsive layouts, keyboard navigation, a skip link, and reduced-motion support.
- Local project images, icons, and font files.

## Featured projects

| Project | Technologies | My contribution |
| --- | --- | --- |
| KFUPM Hub | Figma, UI/UX prototyping | Worked on page layouts, connected screens with buttons, and revised the homepage with student feedback. |
| KFUPM Room Booking System | Java, JavaFX | Collaborated on a team application for checking room availability, making reservations, and reviewing bookings, with user and administrator accounts. |

## Technologies and architecture

| Technology | Role |
| --- | --- |
| HTML5 | Semantic page structure, project content, navigation, and form fields |
| CSS3 | Grid layout, responsive breakpoints, theme variables, and motion |
| JavaScript | Filtering, sorting, skill navigation, theme state, and validation |
| GitHub Pages | Hosting static files from the main branch |

The application runs in the browser from static files. Setup requires a modern browser and a local HTTP server such as VS Code Live Server or Python's built-in server.

## Run locally

1. Download this repository using **Code → Download ZIP** and extract it, or clone it.

   ```sh
   git clone https://github.com/Shublaq/202339150-MohammedShublaq-assignment4.git
   cd 202339150-MohammedShublaq-assignment4
   ```

2. Open the project folder in VS Code and use **Go Live** with the Live Server extension. Alternatively, run Python from the folder containing `index.html`.

   ```sh
   python -m http.server 8000
   ```

   On Windows, use `py -m http.server 8000` if needed.

3. Open [localhost on port 8000](http://localhost:8000/). Stop the Python server with Ctrl+C.

## Project structure

```text
202339150-MohammedShublaq-assignment4/
├── index.html
├── README.md
├── .gitignore
├── .nojekyll
├── css/
│   └── styles.css
├── js/
│   ├── theme.js
│   └── script.js
├── assets/
│   ├── favicon.svg
│   ├── fonts/
│   │   ├── manrope.woff2
│   │   └── OFL-Manrope.txt
│   ├── icons/
│   │   ├── LICENSE-Devicon.txt
│   │   └── [skill icons].png
│   └── images/
│       ├── kfupm-hub.webp
│       └── room-booking.webp
├── docs/
│   ├── ai-usage-report.md
│   ├── technical-documentation.md
│   ├── testing-checklist.md
│   ├── assignment2-ai-usage-report.md
│   ├── assignment3-ai-usage-report.md
│   └── assignment3-testing-checklist.md
└── presentation/
    ├── slides.pdf
    └── recording-guide.md
```

`theme.js` initializes the theme before the stylesheet loads. `script.js` handles interactive behavior after the HTML is parsed. The earlier AI reports preserve the history of the portfolio baseline.

## User guide

1. Use the top navigation to reach Projects, Skills, GitHub, or Contact.
2. Use the sun and moon switch to change the theme. Refresh to check the saved preference.
3. Select a skill such as Figma or JavaFX to navigate to its project.
4. Filter projects by category and use the sort menu to change their order.
5. Select a coursework link to open its GitHub repository.
6. Enter sample contact details and select **Check message** to see validation feedback. Use the email link to send a real message through your email application.

## Verification

The [testing checklist](docs/testing-checklist.md) records automated checks of filtering, sorting, theme persistence, keyboard navigation, assets, form feedback, and layouts at 320, 390, 768, and 1440 CSS pixels. It distinguishes automated checks from personal device and browser checks.

To check manually, try each control, reload after changing themes, use the keyboard to navigate, and resize the browser. Play back the final recording to check narration, screen visibility, synchronization, and the required 5–7 minute duration.

## Deployment

The site is served from `main` and `/(root)` using GitHub Pages. In the repository, open **Settings → Pages** to view publishing settings. The `.nojekyll` file supports direct static-file publishing.

[Open the deployed portfolio](https://shublaq.github.io/202339150-MohammedShublaq-assignment4/)

## Documentation and presentation

- [Technical documentation](docs/technical-documentation.md)
- [Testing checklist](docs/testing-checklist.md)
- [AI usage report and declaration](docs/ai-usage-report.md)
- [Presentation slides](presentation/slides.pdf)
- [Recording guide](presentation/recording-guide.md)

The final presentation recording is submitted through Blackboard as directed by the course. Full AI conversations, intermediate AI artifacts, and the evidence ZIP are submitted separately through Blackboard.

## Limitations and future improvements

- The contact form validates sample input locally. Actual message delivery would require a backend or external service.
- Coursework repositories may require GitHub course access. Their permissions are managed by the course organization.
- Additional original Figma screens and deeper project write-ups can be added as they become available.

## AI assistance and acknowledgments

ChatGPT assisted with design exploration, implementation, debugging, verification, documentation, the presentation script and slides, and submission automation. I selected the Bento Lab design and reviewed the website. The detailed usage log and declaration appear in the [AI usage report](docs/ai-usage-report.md).

Project screenshots come from my earlier portfolio. Devicon-based icons and the Manrope font include their license notices in `assets/`.
