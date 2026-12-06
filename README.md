# ShopNest — E-Commerce Storefront

A responsive React storefront using the free [Fake Store API](https://fakestoreapi.com).

## Features
- Product listing fetched from the API, with loading and error states
- Product details at `/product/:id`
- Search, category filtering and price sorting
- Add to cart from product cards and detail pages
- Cart quantity controls, remove action, item totals and grand total
- Live cart badge and cart persistence with `localStorage`
- React Router navigation and a 404 page
- Responsive layout for mobile, tablet and desktop

## Tech stack
React, Vite, React Router, Context API, JavaScript, CSS and Fake Store API.

## Run locally
1. Install Node.js (LTS).
2. Extract this ZIP and open the project folder in a terminal.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build with `npm run build`.

## Deployment
Push the project to a public GitHub repository, then import it into Vercel or Netlify.
- Build command: `npm run build`
- Output directory: `dist`

## Suggested meaningful commit plan
1. Initialize Vite React project
2. Add global styles and responsive layout
3. Create Navbar component
4. Add product API service
5. Build ProductCard component
6. Build product listing page
7. Add search and category filter
8. Add price sorting
9. Configure React Router
10. Build product details page
11. Add Cart Context and persistence
12. Build cart page and quantity controls
13. Add empty and error states
14. Update README and deployment configuration

## AI usage note
AI assistance was used to generate a starter implementation and explain/debug project structure. Review every component, test the app, and update this note to accurately describe any additional AI assistance before submission.

## Important
Fake Store API is a demo API. Cart changes are stored in the browser using React state and `localStorage`; no real payment or order is processed.
