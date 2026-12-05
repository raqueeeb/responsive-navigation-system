# Responsive Navigation System (Navigo)

Term work project by **Syed Sumaan Sajid** (Roll No. 160923733165).

A six-page static website that demonstrates a complete responsive navigation system:

- Sticky header with logo, horizontal menu and call-to-action button
- Services dropdown submenu (hover on desktop, tap on mobile)
- Off-canvas drawer below 900 px with overlay, focus management and Escape to close
- Active-page highlighting, shadow on scroll, skip link and ARIA states
- Header and footer rendered from one configuration in `js/navigation.js`
- Portfolio filter and contact form validation in `js/app.js`

## Pages
`index.html`, `about.html`, `services.html`, `portfolio.html`, `blog.html`, `contact.html`

## Run locally
Open `index.html` in a browser, or serve the folder:

    npx serve .
    # or
    python3 -m http.server 8000

## Change the menu
Edit `NAV_ITEMS` in `js/navigation.js`. Every page updates automatically.

## Deploy
Vercel: import the repository, framework preset "Other", no build command, output directory `.`.