# Assignment 4 Testing Checklist

## Local verification

| Check | Result |
| --- | --- |
| Responsive layout | Chromium render checked at 320, 390, 768, and 1440 CSS pixels. No horizontal overflow. |
| Project and skill controls | Sorting and filtering passed. The Figma skill link reveals the Hub card when Java is selected and keeps the sort option. |
| Theme | Hero changes from blue to pale periwinkle. The theme is saved on reload. Keyboard activation and the switch state passed. |
| Motion | Hero entry and below-fold section animation ran with motion enabled. A reduced-motion session disabled the hero animation. |
| Accessibility | Keyboard skip link passed. axe reported no violations in the tested light and dark states. |
| Contact | Invalid sample input showed an error. Valid sample input showed a local confirmation. |
| Local assets | Skill icons and both screenshots decoded. No local HTTP errors or JavaScript page errors occurred in the test. |
| GitHub coursework | The three links match the supplied URLs exactly. GitHub returned 404 in the available access checks. |
| JavaScript disabled | Project content and all three GitHub links stayed available. The demo form control stayed disabled. |
| Local mobile Lighthouse 13.6.0 | Performance 100, Accessibility 100, Best Practices 100, SEO 100. Scores describe the local run. |

## Before submission

- Review the design and project descriptions yourself. Try the theme switch, skill shortcuts, and contact form.
- Open the deployed page signed out, then check it on a phone and in a second browser. Confirm repository access with the intended grader or course account.
- Add your own verification results to the AI report, include the complete evidence, and sign and date the declaration yourself.
- Record and play back the presentation. Confirm the links and evidence ZIP before submitting.

The baseline results are available in the [Assignment 3 checklist](assignment3-testing-checklist.md).
