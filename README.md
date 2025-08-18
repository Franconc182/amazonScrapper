# 🛒 Amazon Scraper

Full Stack application that allows you to **search products on Amazon** by keyword and display the results in a web interface.  

It is composed of:
- **Backend** with [Bun](https://bun.sh/) + Express + Axios + JSDOM → scrapes Amazon data.
- **Frontend** with [Vite](https://vitejs.dev/) + Vanilla JavaScript + CSS → consumes the backend and displays the products.

---

## ⚙️ Requirements

- [Bun](https://bun.sh/) installed globally.
- [Node.js](https://nodejs.org/) (for running the frontend with Vite).
- Git (optional, to clone the repository).

---

## 📂 Project Structure
amazon-scraper/
├── backend/ # Backend with Bun + Express
│ ├── index.js
│ ├── package.json
│ └── bun.lockb
│
├── frontend/ # Frontend with Vite + Vanilla JS
│ ├── index.html
│ ├── main.js
│ ├── style.css
│ └── package.json
│
└── README.md

---

## 🚀 Installation & Running

### Clone the repository
```bash
git clone https://github.com/your-username/amazon-scraper.git
cd amazon-scraper

Backend (Bun + Express)

cd backend
bun install        # Install dependencies
bun run index.js   # Start the server
Backend runs at: http://localhost:3000
Main endpoint: GET /api/scrape?keyword=yourKeyword
Example: http://localhost:3000/api/scrape?keyword=laptop

Frontend (Vite + Vanilla JS)

cd ../frontend
npm install       # Install dependencies
npm run dev       # Start Vite dev server
Frontend runs at: http://localhost:5173

🎯 Features

Enter a keyword in the search bar.
Frontend makes a request to the backend.
Backend scrapes Amazon and returns JSON with:
✅ Product Title
✅ Rating (stars out of five)
✅ Number of reviews
✅ Product image URL
Results are displayed as cards in a grid (ecommerce style).

🛠️ Tech Stack

Backend:
Bun
Express
Axios
JSDOM

Frontend:
Vite
Vanilla JavaScript
CSS (Flexbox/Grid)