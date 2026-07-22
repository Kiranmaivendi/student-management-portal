## Vibe
- Dieter Rams Functionalism × Blueprint Material — disciplined grid, authoritative navy structure, gold accents as minimal focal signals

## Color
- Primary: #1E3A5F
- On Primary: #FFFFFF
- Accent: #B8860B
- On Accent: #0F172A
- Background: #F8F9FB
- Foreground: #0F1A2E
- Muted: #EDF0F5
- Border: #D8DDE5
- Secondary: #2C4F7C

## Typography
- Heading: Nunito (family: Nunito, sans-serif, weight: 700, url: https://resource-static.bj.bcebos.com/fonts-skill/Nunito-VariableFont_wght.ttf)
- Body: HarmonyOS Sans (family: HarmonyOSSans, sans-serif, weight: 400, url: https://resource-static.bj.bcebos.com/fonts-skill/HarmonyOSSans_Regular.ttf)

## Visual Language
- Core visual signature: Navy sidebar with gold left-border active indicator; blueprint-style thin horizontal rule separators between data rows; no decorative fills
- Material & depth: Cards use white background on F8F9FB shell, single 1px Border (#D8DDE5) outline, no box-shadow; sidebar elevated via background color contrast alone
- Containers & buttons: Cards — white fill, 1px solid Border, 6px radius; Primary button — solid Primary fill; Secondary button — Muted fill + Foreground text; Danger — red badge only on status chips
- Layout rhythm: Sidebar (Primary navy) 260px fixed left; header bar white with bottom border; KPI cards row spans full content width; table rows alternate white/Muted; accent gold appears only on active nav item, stat card icon, and CTA

## Animation
- Entrance: page content fades in 200ms ease-out on route change
- Interaction: button press scale 0.97 100ms; table row hover background transition 150ms
- Scroll / transition: sidebar nav item active indicator slides 150ms ease

## Forbidden
- No gradient backgrounds, no frosted glass, no sweeping color fills on large surfaces
- No rounded pill buttons or bubbly card shadows
- No emoji in UI elements or navigation

## Additional Notes
- Bootstrap 5 is the CSS framework; all color tokens map to CSS variables overriding Bootstrap defaults
- Login page: split-screen layout — left panel solid Primary navy with product branding, right panel white form area
- Dark mode: sidebar stays dark navy; content area switches to #1A1F2E background with #E2E8F0 foreground
