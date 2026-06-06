# OpenEMR Theme Notes

This theme layer is based on the provided screenshots and aims to match the visual language more closely:

- Dark navy header and navigation chrome
- Coral top bars, tabs, and primary action buttons
- Pale blush background work area
- Thin coral borders instead of deep shadows
- Flat report tables with coral header rows
- Compact form controls using light gray inputs on blush panels

## Core colors

- `--oe-navy-900`: `#243247`
- `--oe-coral-600`: `#ea7a69`
- `--oe-coral-500`: `#f08d7d`
- `--oe-blush-100`: `#fce9e5`
- `--oe-line`: `#e59b91`
- `--oe-ink`: `#223146`

## Suggested mapping

- App header: `.topbar-shell`
- Sidebar/nav: `.sidebar-shell`
- Top patient/module banner: `.module-banner`
- Report filter block: `.filter-ribbon`
- Main cards: `.panel`
- Tables: `.table-shell`
- Tabs: `.tab-strip`, `.tab-chip`, `.tab-chip-active`

## If you want this wired into the React screens

Apply these classes to the shared layout and table components so the whole module inherits the OpenEMR look without rewriting every page.
