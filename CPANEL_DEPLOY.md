# cPanel Deployment Guide (Janasheba Hospital & Diagnostic Center)

This React + Vite + TypeScript website builds into a 100% static bundle (`dist/`) ready for Apache/cPanel `public_html` hosting.

## Steps to Deploy on cPanel

1. **Install & Build Locally**:
   ```bash
   npm install
   npm run build
   ```
   This generates the production `dist/` folder containing:
   - `index.html`
   - `assets/` (minified CSS, JS chunks, and optimized local images)
   - `.htaccess` (automatically copied from `public/.htaccess` for React Router SPA support, GZIP, and caching)
   - `robots.txt` and `sitemap.xml`

2. **Package the `dist/` Contents**:
   - Open the `dist/` folder, select **all files inside `dist/`** (make sure hidden files like `.htaccess` are included), and compress them into `site-build.zip`.

3. **Upload to cPanel**:
   - Log in to **cPanel** -> **File Manager** -> open `public_html/` (or your addon domain folder).
   - Enable **Show Hidden Files (dotfiles)** in File Manager Settings (top-right) so `.htaccess` is visible.
   - Upload `site-build.zip` and click **Extract**.
   - Done! All routes (`/doctors`, `/services`, `/doctor/dr-arif-anwar`, etc.) work directly on refresh.
