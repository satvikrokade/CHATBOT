# GovAssist AI

A lightweight, fully offline government-services chatbot for India. It helps citizens quickly find **required documents** for common services and detailed information about **government welfare schemes**.

> **No external AI API is used.** All responses are served from structured data embedded directly from a local SQL schema — there are no calls to OpenAI, Gemini, or any third-party AI/LLM service.

---

## Features

| Feature | Detail |
|---|---|
| Document lookup | Find required documents for services like Passport, Driving Licence, Bank Account, College Admission, Jobs, and Scholarships |
| Scheme info | Get eligibility, benefits, and official links for 15+ government schemes (PM-KISAN, Ayushman Bharat, PM-JAY, PMAY, and more) |
| Quick chips | One-click shortcuts in the sidebar and input bar |
| Fully offline data | All data is sourced from `gov_assist_schema.sql` — no database server or API key required |
| Serverless-ready | Deployed on Vercel using serverless API functions |

---

## Tech Stack

- **Frontend** — Plain HTML, CSS, JavaScript (no framework)
- **Backend** — Vercel Serverless Functions (Node.js)
- **Data source** — Structured data extracted from `gov_assist_schema.sql` and embedded as a JS module (`api/data.js`)
- **No external APIs** — No OpenAI, Gemini, or any AI API is used

---

## Project Structure

```
├── index.html              # Frontend UI
├── package.json            # Project metadata
├── vercel.json             # Vercel deployment config
├── gov_assist_schema.sql   # Original SQL schema (reference only)
├── server.js               # Local Express server (for local dev with MySQL)
└── api/
    ├── data.js             # All documents & schemes data (offline, from SQL)
    ├── documents/
    │   └── [service].js    # Serverless function: GET /api/documents/:service
    └── scheme/
        └── [name].js       # Serverless function: GET /api/scheme/:name
```

---

## Data Source

All chatbot responses are powered by data defined in [`gov_assist_schema.sql`](./gov_assist_schema.sql) and copied into [`api/data.js`](./api/data.js). This includes:

- **9 documents** (Aadhaar, PAN, Birth Certificate, etc.)
- **6 use-case → document mappings** (Passport, Driving Licence, Bank Account, etc.)
- **15 government schemes** (Ayushman Bharat, PM-KISAN, PMAY, Jan Dhan, and more)

No live database or API connection is required at runtime.

---

## Deploying to Vercel

### Prerequisites
- [Vercel CLI](https://vercel.com/docs/cli) installed: `npm i -g vercel`
- Or use the [Vercel Dashboard](https://vercel.com/new) to import directly from GitHub

### Steps

```bash
# 1. Navigate to the project folder
cd "JAVASCRIPT/CHATBOT"

# 2. Login to Vercel (first time only)
vercel login

# 3. Deploy
vercel

# For production deployment
vercel --prod
```

Vercel automatically detects:
- `index.html` → served as the static frontend
- `api/**/*.js` → deployed as serverless functions

---

## Running Locally (with MySQL)

If you want to run the original Express + MySQL backend locally:

```bash
# Install dependencies
npm install express mysql2 cors

# Import the schema into MySQL
mysql -u root -p < gov_assist_schema.sql

# Start the server
node server.js
```

Then open `index.html` in your browser. Make sure to revert the API URLs in `index.html` back to `http://localhost:5000/...` for local use.

---

## Supported Queries

| Query type | Example |
|---|---|
| Documents | `documents for driving license` |
| Documents | `what documents for passport` |
| Documents | `documents needed for bank account` |
| Scheme | `scheme Ayushman Bharat` |
| Scheme | `tell me about PM-KISAN` |
| Scheme | `scheme PM-JAY` |
| Help | `help` |

---

## License

MIT — free to use and modify.
