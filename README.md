# Glow Naturally - Fullstack Demo

A simple fullstack skincare demo application built with NestJS (Backend) and Vanilla JS + CSS (Frontend).

## Prerequisites
- Node.js & npm
- Python (for a simple frontend static server)

## Running the Application

### 1. Start the Backend
The backend runs on NestJS and uses an in-memory datastore.
```bash
cd backend
npm install
npm run start
```
The backend will run on `http://localhost:3000`.

### 2. Start the Frontend
The frontend uses plain HTML/JS/CSS. You can serve it using any static server.
Using Python:
```bash
cd frontend
python3 -m http.server 5173
```
Or using Node `http-server`:
```bash
cd frontend
npx http-server . -p 5173
```
Then open `http://localhost:5173` in your browser.

### 3. Usage
- The homepage will automatically fetch products from the backend via REST API.
- Clicking "Add to Cart" increments the cart icon in the navigation bar.
- Submitting the contact form will send a POST request to the backend and display an in-memory success log.

## Features
- **Modern Minimal UI**: Built with a soft aurora background and glassmorphism.
- **In-Memory Seeded API**: Products and Contact modules in NestJS.
- **Seeders**: Initial data is automatically seeded on startup from `backend/src/products/products.seed.ts` mimicking db behavior.
