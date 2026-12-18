WEB TECHNOLOGIES — LAB 4
Your First API Endpoint

FOLDER CONTENTS
- server.js: Express server with exactly one API route: GET /api/products.
- public/index.html: plain HTML page that fetches the API and displays the products.
- package.json: project configuration and Express dependency.

REQUIREMENTS
- GET /api/products returns six hardcoded products as JSON.
- Successful response status is 200.
- The HTML page uses fetch() to request the endpoint.
- The page renders the returned product list without reloading.
- No database is used because database integration is optional for this lab.

HOW TO RUN (Windows PowerShell / Command Prompt)
1. Open a terminal in the lab-4 folder.
2. Install dependencies:
      npm install
3. Start the server:
      npm start
4. Open this page in your browser:
      http://localhost:3000
5. To view the raw JSON response for the completion PDF, open:
      http://localhost:3000/api/products

HOW TO RUN (Ubuntu)
1. Open a terminal in the lab-4 folder.
2. Run:
      npm install
      npm start
3. Open http://localhost:3000 in your browser.
4. Open http://localhost:3000/api/products to view the raw JSON.

IMPORTANT
Keep the terminal running while testing the page. The HTML uses a relative
fetch URL (/api/products), so open it through http://localhost:3000 rather
than double-clicking the HTML file.

COMPLETION PDF
After running the project, take screenshots of:
1. The product page at http://localhost:3000 showing the loaded products.
2. The raw JSON response at http://localhost:3000/api/products.
Place these screenshots in your completion PDF and save it inside this lab-4
folder. The screenshots must come from your own running server.
