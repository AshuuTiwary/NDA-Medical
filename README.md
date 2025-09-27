NDA Medical

This repository contains a cleaned-up single-page web application for a Defence Entry Medical Self-Assessment.

Structure:
- index.html — Main entry page that links to the extracted CSS and JS.
- styles/main.css — Separated stylesheet.
- scripts/main.js — Separated JavaScript logic.
- img/ — Directory to place Ishihara plate images (img/1.png ... img/11.png).

How to use:
1. Open `index.html` in a browser (no build step required). If you plan to serve it locally, use a static server like `Live Server` in VS Code or `python -m http.server`.

How to publish to GitHub (PowerShell):
1. Restart PowerShell after installing Git.
2. cd "C:\Users\singh\Downloads\FIRST"
3. git init
4. git add .
5. git commit -m "Initial commit - NDA Medical"
6. Create a GitHub repo named `NDA-Medical` (or `NDA Medical`) via the web UI.
7. git remote add origin https://github.com/<your-username>/NDA-Medical.git
8. git branch -M main
9. git push -u origin main

Notes:
- Ensure the `img/` files are present before committing so the color plates load correctly.
- If you prefer, I can continue and initialize the repo and push for you once your shell recognizes `git` and you provide a remote URL or a GitHub token.
