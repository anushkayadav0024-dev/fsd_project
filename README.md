# Wayfinder — Transport Allocation

A lightweight React + Vite dashboard for reviewing transport requests and assigning available vehicles and drivers.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build`.

## How it works

- Select a pending request from the list.
- Choose a vehicle that has enough seats and is not already assigned.
- Choose an available driver and allocate the request.
- Request status and availability counters update immediately.

This starter app keeps its sample data in browser memory. Refreshing the page restores the demo data; no backend or database is connected.

## Deploy on Render

The `render.yaml` file contains the settings for a Render static site. In Render, choose **New + → Blueprint**, connect this repository, and approve the `transport-allocation` service. Render will build the app and provide its public URL.