# Internal Client Dashboard

A modern, responsive dashboard for monitoring internal project metrics and client statuses. Built using pure HTML, CSS, JavaScript alongside Bootstrap 5, Chart.js, and DataTables.

## Features

- **Responsive Layout:** CSS Flexbox/Grid via Bootstrap 5 ensures a clean viewing experience across desktops, tablets, and mobile devices.
- **Modern UI Styling:** Incorporates glassmorphic elements, subtle shadows, and vibrant hues, providing a "premium" dynamic aesthetic inspired by modern enterprise tooling.
- **Data Visualizations:** Utilizes [Chart.js](https://www.chartjs.org/) to render a stylized, interactive stacked bar chart for tracking project statuses spanning multiple months.
- **Interactive Tables:** Utilizes [DataTables.js](https://datatables.net/) providing client records with built-in instant search, pagination, and multi-column sorting capabilities out of the box.

## Setup & Deployment Instructions

This application is composed entirely of static assets. No build steps or heavy backend frameworks are strictly required to run or deploy the front-end directly as it exists.

### Local Development Setup

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd Client-Dashboard
   ```

2. **Serve the files:**
   Since the app uses simple frontend files and pulls external libraries via CDN, you can run a basic static server to view the application in your browser. 
   
   If you have Python 3 installed:
   ```bash
   python -m http.server 8000
   ```
   
   If you have Node.js / `npm` installed:
   ```bash
   npx serve .
   ```

3. **Access the Dashboard:**
   Open your preferred web browser and navigate to: `http://localhost:8000` (or the port specified by your static server).

### Deployment

Because this dashboard consists of static HTML, CSS, and JS files, it is highly portable and can be deployed to nearly any web hosting provider or CDN.

**Standard Deployment Providers:**
- **GitHub Pages:** Just push to your `main` branch (if configured) or the `gh-pages` branch.
- **Netlify / Vercel:** Connect your GitHub repository to Netlify or Vercel edge networks. No build commands are needed. Simply set the publish directory to the root `/`.
- **AWS S3:** Upload the files directly to a publicly accessible S3 bucket configured for static website hosting.

### Updating Libraries

Currently, the application brings in styling and logic scripts via unpkg or cloudflare CDNs to maintain low configuration overhead. 
If needed, they can be found within the `<head>` and just before the closing `</body>` tags in `index.html`.

Enjoy managing your dash metrics!
