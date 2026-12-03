# DataCoffee

DataCoffee is an Angular 22 marketing site with an Express 5 API. It is designed for Node.js 26 LTS and npm 11.

## Run locally

Install dependencies once with `npm install`, then start both the Node API and Angular development server:

```bash
npm run dev
```

Open `http://localhost:4200`. Angular proxies `/api` requests to Express on port 3100, leaving port 3000 available for the DataCoffee product app. The API health check is at `http://localhost:3100/api/health`.

## Build and serve

```bash
npm run build
npm start
```

The production server serves the Angular build and API together on port 3100 by default; set `PORT` to change it.

## Components

Page sections live in `src/app/components/sections`; the announcement, header, and footer live in `src/app/components/layout`. Feature and news cards are reusable standalone components.

## Demo form

The local API validates demo requests and returns an acknowledgement. It does not store or forward contact information; connect a CRM or persistence layer before using the form in production.
