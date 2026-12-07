# DataCoffee

DataCoffee is an Angular 22 marketing site with an Express 5 API. It is designed for Node.js 26 LTS and npm 11.

## Run locally

Install dependencies once with `npm install`, then start both the Node API and Angular development server:

```bash
npm run dev
```

Open `http://localhost:4200`. Angular proxies `/api` requests to Express on port 3100, leaving port 3000 available for the DataCoffee product app. The API health check is at `http://localhost:3100/api/health`.

Demo form submissions are validated and stored in `server/data/datacoffee.sqlite` using Node's built-in SQLite support. Override the database file location with `DATABASE_PATH`.

## Build and serve

```bash
npm run build
npm start
```

The production server serves the Angular build and API together on port 3100 by default; set `PORT` to change it.

## Components

Page sections live in `src/app/components/sections`; the announcement, header, and footer live in `src/app/components/layout`. Feature and news cards are reusable standalone components.

## Demo form

The local API stores demo requests locally and does not forward contact information to a CRM or sales inbox. Protect and back up the SQLite file appropriately before collecting real customer data; add access-controlled lead-management and retention workflows before production use.

Run the API tests with `npm run test:api`.
