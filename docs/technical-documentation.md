# Technical Documentation

## Architecture

This is a static application with one HTML document, one stylesheet, and two scripts. It works from a project subdirectory because browser assets use relative paths. The GitHub repository list makes a read-only HTTPS request to GitHub's public API.

| Component | Implementation |
| --- | --- |
| Project list | `js/script.js` keeps a reference to each project card in featured order. It sorts a copy and toggles each card's `hidden` property. The filter state and selected sort option remain independent. |
| KFUPM Hub | The project card links to a featured case study and concept demo. The demo uses labelled native radio buttons grouped in a fieldset. CSS `:checked` shows the selected panel while hiding the other two. The browser provides click, touch, and arrow-key behavior. The project filter and sort act on the projects list and have no effect on the featured demo. |
| Entry navigation | A keyboard-visible skip link targets the main landmark. Its `tabindex="-1"` lets fragment navigation move keyboard focus without adding another tab stop. |
| Theme | `js/theme.js` applies a saved preference or the OS preference before the stylesheet loads. The main script toggles it and updates the switch state. If browser storage is unavailable, the switch still works until reload. |
| GitHub list | The script displays loading, success, empty, or error feedback. A ten-second timeout prevents indefinite loading. Retry repeats the request. Repository URLs are restricted to the profile's GitHub path and remote text is inserted with `textContent`. |
| Contact | HTML constraint validation checks required fields and email format after trimming. JavaScript enables the **Check message** button and intercepts form submission. Demo fields omit names because there is no submission payload. The email link opens the visitor's mail app. |

## Responsive design and performance

The Projects grid uses two columns on desktop and one column on narrower screens. WebP previews reserve space through image dimensions and CSS aspect ratio, and load lazily. The entry page shows the existing Figma preview at its original aspect ratio with explicit dimensions. The concept demo requires no additional assets, scripts, or requests. System fonts avoid font downloads. The stylesheet accounts for reduced-motion preferences. Long repository names wrap inside their cards.

## Deployment on GitHub Pages

Create the public Assignment 4 repository and push the `main` branch. In its **Settings → Pages**, choose **Deploy from a branch**, `main`, and `/(root)`, then save. The `.nojekyll` file lets Pages serve the static files as-is. Open the URL shown in Pages settings after the build. Check the site in a signed-out browser and add the verified URL to the README.

## Scope and future work

The portfolio screenshot shows the KFUPM Hub prototype's student sign-in screen. The case study describes the student workspace concept. The concept demo contains fictional classroom examples and does not access student accounts or live course data. The portfolio itself calls GitHub's public API and has no account sign-in. The contact form validates sample input locally. Future work could add more Figma screens after their sharing permissions are checked, and a contact delivery service if real web-form delivery becomes a goal.
