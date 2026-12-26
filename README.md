# Herbal Shampoo E-commerce Website

**Status: Freelance Project — In Progress** (not completed yet)

## What is this project?

I am developing the **frontend** of a small e-commerce website
for homemade herbal shampoo products for a freelance client,
using **React**.

In my last interview, they told me to learn React. So I am learning
React and building this project with React components.

It is a small version only. It has:

1. Product display (see the shampoo products)
2. Add to cart (with quantity and total amount)
3. Simple order form (name, phone, address)

The product names and prices are **sample data**.

## Technologies

- React
- JavaScript
- CSS

Frontend only. That is all.

Note: Node.js is **only a tool** to run this React project on the
laptop (using Vite). It is not used as a backend in this project.

## What is NOT included

- No backend
- No database
- No login / signup
- No payment (no real payment)
- No delivery tracking
- No admin panel

## Project structure (line by line)

- `index.html` — the first page. React shows the app inside it.
- `package.json` — list of packages this project needs, and the
  run commands (`dev`, `build`, `preview`).
- `vite.config.js` — settings for Vite, the tool that runs the app.
- `src/main.jsx` — starts the React app.
- `src/App.jsx` — main component. It has the product list and the
  cart. It joins products and cart together.
- `src/index.css` — all the styles (colours, layout, buttons).
- `src/components/ProductCard.jsx` — shows **one** shampoo product
  with name, price and Add to Cart button.
- `src/components/Cart.jsx` — shows cart items, quantity buttons,
  total amount and the simple order form.
- `README.md` — this file.

## How the React parts work

- **Component** means one small part of the page.
  ProductCard is one component. Cart is another component.
- **Props** means sending data from one component to another.
  App sends product details to ProductCard using props.
- **useState** stores changing data, like cart items.
  When the cart changes, React updates the page automatically.

## How to run on laptop

1. Install **Node.js** on the laptop. This is only a tool to run
   the React project. Download it from https://nodejs.org
2. Open this project folder in VS Code.
3. Open the terminal in VS Code.
4. Type `npm install` and press Enter. This downloads React and
   Vite for this project. Do this only the first time.
5. Type `npm run dev` and press Enter.
6. The terminal will show a link like `http://localhost:5173`.
   Open that link in the browser. The website will work there.
7. To stop, go to the terminal and press `Ctrl + C`.

To make the final website files, type `npm run build`.
It creates a `dist` folder. That `dist` folder is used for
putting the website live.

## Interview lines (simple English)

- "I am developing this e-commerce frontend using React."
- "I used components for product cards and cart."
- "I used useState to manage cart items and total."
- "Props are used to send product details from App to ProductCard."
- "This is a frontend-only version, and it is still in progress. Login, payment and delivery tracking are not included."
