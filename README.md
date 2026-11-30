# SUNBURN — Printable Festival Ticket

A responsive, dark-themed ticket studio for the SUNBURN Goa music night. Guests can personalise the name, pass category, seat/zone and ticket reference, preview the tear-off ticket, and print it at a real-world size.

## Files
- `index.html` — ticket studio structure and live preview
- `style.css` — dark interface, responsive ticket, CSS barcode, perforation and print layout
- `script.js` — live field updates, pass pricing and print/reset controls

## Run locally
1. Download or extract the project folder.
2. Open `index.html` in a modern browser.
3. Edit the ticket fields and select **Print ticket**.

No build tools or dependencies are required. The concert background image and Google Fonts load from the internet; the barcode and perforation are generated with CSS.

## Print setup
- Paper size: **180 mm × 80 mm** (custom size if your printer does not list it).
- Scale: **100% / Actual size**.
- Margins: **None**.
- Headers and footers: **Off**.
- Background graphics: **On** (for the full dark concert artwork).
- Orientation: **Landscape**.

The print stylesheet hides the editor and surrounding page UI, then prints one 180 × 80 mm ticket per page. For best results, use a printer that supports custom paper sizes or print to PDF with a custom page size.

## Design and implementation note
The ticket is divided into a large event panel and a narrow tear-off stub using CSS Grid. A repeating-linear-gradient creates the barcode without an image or external barcode library. A narrow repeating gradient forms the perforation line, with circular pseudo-elements creating the notch cut-outs. The print media query applies a fixed 180 × 80 mm page and removes the editor so the ticket prints by itself. On small screens, the ticket changes to a vertical stacked layout while keeping the tear line visible.

## Event details
- SUNBURN — One night. All the feels.
- 19 December 2026 · Goa, India
- Gold: ₹2,500 · Platinum: ₹1,800 · Silver: ₹1,200

## Note
The barcode and QR-style square are decorative CSS visuals for this design task; neither is connected to a ticket validation or scanning system. A production QR code/barcode would need to encode a unique ticket ID and be validated by an event check-in system.
