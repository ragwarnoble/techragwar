# RagwarTech website contributor instructions

## Web accessibility

Target [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/) for public pages and interactive flows.

- Use semantic HTML, page language and titles, meaningful headings and landmarks, skip navigation, labeled fields and descriptive links. Prefer native controls. Give custom widgets correct names, roles, states and keyboard behavior.
- Keep all actions keyboard operable with logical focus order, visible focus that fixed UI does not obscure, no keyboard traps, and focus restoration after dialogs. Provide alternatives to dragging and meet the 24 × 24 CSS pixel pointer-target criterion, including its documented exceptions.
- Meet 4.5:1 text contrast for normal text, 3:1 for large text and 3:1 for required visual boundaries and states. Convey information with text or another cue as well as color. Verify at 200% text resize and 320 CSS pixels of viewport width, subject to WCAG’s applicable exceptions.
- Supply meaningful alternatives for informative images and empty alt text for decorative images. For charts and diagrams, provide an adjacent HTML explanation or data table covering their essential information. Caption prerecorded synchronized media and provide audio descriptions where required.
- Make errors actionable and associated with their fields. Expose status updates to assistive technology without stealing focus. Respect reduced-motion preferences and provide pause or stop controls where required.
- For UI and content PRs, run the project’s lint/build and automated accessibility checks where available. Manually check affected paths with keyboard, focus order and visibility, screen reader, zoom/reflow, contrast and relevant interaction states. Record the tested paths, findings, limitations and any checks still pending. Automated scans cover only part of WCAG.

### RagwarTech homepage checks

Keep architecture diagrams readable as HTML at narrow widths and under zoom. Verify the homepage heading and landmark order, navigation and contact links, and any portfolio assistant controls or status messages changed by a PR.
