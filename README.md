# Campus Compass — VIVA College

A responsive, static campus directory built with HTML, CSS and JavaScript. It helps students browse the currently listed college locations by floor, search by room/name/keyword, filter by category, view verification notes and open official resource links through QR codes.

## Project files

- `index.html` — page structure
- `styles.css` — responsive lilac/purple visual design
- `places.js` — campus directory data (216 records in this supplied version)
- `app.js` — search, floor/category filters, detail dialog, gallery and QR rendering
- `assets/images/` — supplied campus photographs
- `assets/qr/` — generated QR images for official college/admission resources
- `PHOTO-INVENTORY.md` — photo-use notes

## Run locally

Open `index.html` in a browser. For a local development server, open this folder in VS Code and use a simple static server / Live Server extension. No backend or database is required.

## Deploy with GitHub Pages

1. Open the existing repository: `TAELAK/Campus-Compass-1`.
2. Back up or download the current repository before replacing files.
3. Upload the contents of this folder to the repository root (not the enclosing ZIP folder).
4. Commit the changes to the branch/folder configured for GitHub Pages (commonly `main` / root).
5. Wait for the Pages deployment to finish, then test the live site on desktop and mobile.

## Important accuracy note

The directory distinguishes officially documented room/floor information from student-reported or unverified details. Official room listings do not establish current occupancy, exact corridor turns, accessibility, or live opening hours. Do not present unverified information as a confirmed route. Confirm uncertain details with college staff.

## Quick test checklist

- Search for `Library`, `Room 317`, `Principal`, and `Physics Lab`.
- Try each floor button and confirm the active floor styling.
- Combine a floor selection with a category filter and search term.
- Open a place card and check its verification label and source link.
- Scan all four QR codes with a phone camera.
- Check the page at a narrow mobile width and confirm images load.
