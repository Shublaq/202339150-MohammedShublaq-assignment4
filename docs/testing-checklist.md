# Assignment 4 Testing Checklist

## Local verification

The Assignment 4 checks cover the site from a local HTTP server. The GitHub success, failure, and retry scenarios use controlled responses so they can be repeated without API rate limits. Historical checks from the baseline are available in the [Assignment 3 checklist](assignment3-testing-checklist.md).

| Check | Local result |
| --- | --- |
| Chromium layout | Passed at 320, 390, 768, and 1280 CSS pixels with the case study open. No horizontal overflow. |
| Keyboard and touch | Skip link focused the main landmark. Enter and Space toggled the case study. Touch opened it with JavaScript disabled. |
| Project state | Filtering changed the project count and preserved the selected sort and open case study. Reload reset the disclosure. |
| Theme and accessibility | The theme survived reload. axe reported zero violations in the tested light and dark states. |
| Contact | Invalid data showed an error, editing cleared it, and valid sample input showed success without navigation. The button stayed disabled with JavaScript off. |
| GitHub list | A controlled 503 response showed an error, and Retry rendered the controlled success response. A separate command-line request confirmed the public endpoint responded. |
| Local mobile Lighthouse 13.6.0 | Performance 100, Accessibility 100, Best Practices 96, SEO 100. The Best Practices audit flagged a GitHub API network error from the audit browser. |

Local results cover Chromium, including emulated touch. Physical-device and second-browser checks, and a live check from the deployed URL, are pending.

## Before submission

- Confirm case study content and write the personal Figma reflection in your own words.
- Open the deployed site while signed out, then check it on a phone and in a second browser. Verify links, navigation, responsive layout, the GitHub list, and the contact demo.
- Run Mobile Lighthouse on the deployed URL. Record the date, browser, and scores if used in the presentation.
- Review the AI usage log, capture the complete conversations and original outputs, and sign and date the declaration.
- Verify the public repository and deployment links, play the full presentation recording, and confirm the Blackboard submission items.
