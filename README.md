# Spartan Fitness Website

A responsive six-page static website concept built with HTML, CSS and vanilla JavaScript. It includes the supplied Spartan Fitness logo and uses its black, white and vivid-red brand palette.

## Run locally
Open `index.html` in a browser, or use a local server:
- VS Code: install/use Live Server and open `index.html`.
- Python: run `python -m http.server 8000` from this folder, then visit `http://localhost:8000`.

## Pages
- `index.html` – Home
- `about.html` – About
- `programs.html` – Programs
- `gallery.html` – Filterable gallery with lightbox
- `membership.html` – Membership enquiry
- `contact.html` – Contact details and enquiry

## Brand colours
The site follows the supplied logo: near-black backgrounds (`#080808`), white typography, vivid red primary accents (`#F71918`) and restrained dark-red secondary accents (`#A90F13`). Edit the CSS variables at the top of `css/style.css` to change the palette globally.

## Logo
Replace `assets/spartan-logo.png` to change the logo. `assets/favicon.png` is the browser tab icon.

## Edit business details
Update the address, phone number, Instagram handle and public details in the HTML footer/contact page. Confirm every public business detail with Spartan Fitness before publishing.

## WhatsApp
Edit `WHATSAPP_NUMBER` in `js/script.js`. Use the international format with country code and no plus sign. The current number is included from the supplied brief and must be verified with the gym.

## Forms
Forms are intentionally configured as WhatsApp enquiry builders. They do not submit to a server or store personal data. The visitor reviews the generated message and must press Send in WhatsApp. To use Formspree, configure an endpoint and update the form handler in `js/script.js`; do not claim submissions are delivered until tested.

## Images
The current fitness photographs are remote Unsplash stock images used only for the concept. Replace them with gym-approved photographs before presenting this as the gym's actual gallery. Search for `images.unsplash.com` in the HTML files to update image URLs.

## SEO / deployment
Replace `https://your-domain.example/` in canonical tags, `robots.txt` and `sitemap.xml` with the final domain. Add the verified LocalBusiness structured data only after confirming the gym's details.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder (not the ZIP file itself).
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git.
3. Select the repository.
4. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (or the repository root).
5. Deploy. Add a custom domain from the Pages project settings when ready.

## Important demo notice
This is an independent website concept created for demonstration purposes. It is not an official Spartan Fitness website. Confirm business details, program availability, imagery, operating hours and contact information before launch.
