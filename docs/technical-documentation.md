# Technical Documentation

| Component | Implementation |
| --- | --- |
| Bento layout | CSS Grid lays out the hero, university, skills, and about tiles. The grid becomes one column at narrow widths. Project screenshots use the original WebP assets and retain their aspect ratio. |
| Themes | The startup script reads the saved theme or system preference before CSS loads. Custom properties control colors in both themes. Each switch synchronizes the document theme, switch state, and local storage. |
| Motion | CSS animates opacity and position on entry, colors on theme changes, and slight movement on hover. An IntersectionObserver triggers each section entrance once. The reduced-motion media query also turns off smooth scrolling. Content starts visible and works if motion, JavaScript, or IntersectionObserver is unavailable. |
| Projects | JavaScript keeps references to the original cards, sorts a copy, and toggles each card’s `hidden` property based on the active category. The UI keeps category and sort state independent. Project skill links clear an incompatible filter before jumping to the matching card. CSS highlights the destination via `:target`. |
| GitHub coursework | Three hand-picked links are rendered directly in HTML. The portfolio has no runtime dependency on GitHub’s API. Repository access is controlled by GitHub and the course organization. |
| Contact | Native constraint validation checks required fields and email format after trimming. The page prevents submission and displays local validation feedback. The mail link opens the visitor’s mail app. |

## Assets and performance

The screenshots came from the Assignment 3 portfolio and are loaded lazily. Skills use locally hosted PNGs based on Devicon. The JavaFX tile pairs the Java icon with an FX badge. The variable Manrope font is served locally in WOFF2 format with a system-font fallback. Font and icon license notices are included in `assets/`.

## Deployment

Push the Assignment 4 public repository’s `main` branch. In **Settings → Pages**, choose **Deploy from a branch**, `main`, and `/(root)`, then save. The `.nojekyll` file lets GitHub Pages serve the static site as-is. Add the verified public Pages URL to the README.

## Limitations and future work

GitHub returned 404 for the selected lab URLs from the available signed-out or unauthenticated checks. A course account with repository access may see them. The website links do not change those permissions. Future work could add brief public write-ups of course labs if course rules permit, or expand the KFUPM Hub project description with additional prototype screenshots if they become available.
