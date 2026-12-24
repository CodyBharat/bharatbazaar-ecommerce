# BharatBazaar — Your Own Electronics Bazaar

I built this electronics e-commerce website with React and Vite as
my AlmaBetter capstone project (Track 1, Module 2).

I kept only one category, electronics, so the project scope stays
focused and simple to explain.

**Live link:** To be added after deployment
**Made by:** Bharat Sharma

## About this project

In this project, a user can see electronics products like smartphones,
laptops, tablets and accessories, search and filter them, open
product details, add products to cart and wishlist, apply a promo code,
place an order from checkout page, and see order history. I also made
login and register pages.

Right now this is only the frontend part. In my next module I will
connect my own backend with Node.js, Express and MongoDB.

## Features I made

- Home page with banner, electronics types and featured products
- Products page with search, category / brand / price / rating filters,
  sorting and pagination
- Search bar in the header. Searching opens the products page
- Product details page with image gallery, reviews, quantity
  option, Add to Cart, Buy Now and related products
- Cart page with quantity change, remove item, promo code and full
  price details. Cart is saved in localStorage
- Promo codes: `WELCOME10` for 10% off and `BAZAAR500` for ₹500 off
  above ₹4,999
- Checkout page, only after login, with address form validation
  and payment options
  (UPI, Card and Cash on Delivery). Payment is only for demo
- Login and register pages with validation. User data is saved in
  localStorage for now
- Wishlist page where user can move saved product to cart
- Order history page, shown only after login. New order also
  comes in this list
- Website is responsive, so it works on mobile, tablet and desktop
- If product API does not load, backup products will show so website
  does not look empty

## Tech stack

- React 18 and Vite
- React Router for pages
- Context API and hooks for state
- Plain CSS written by me, no CSS framework
- DummyJSON API for electronics products (smartphones, laptops,
  tablets and mobile accessories), with backup product data in the project
- localStorage for cart, wishlist, user and orders

## Price note

DummyJSON API gives price in dollars. I converted price to rupees
using 1 dollar = ₹83, because this is an Indian electronics shopping website.
MRP is calculated from discount percentage given by the API.

## How to run this project

First install all packages:

```bash
npm install
```

Then start the project:

```bash
npm run dev
```

Open the link shown in terminal, mostly `http://localhost:5173`.

To make production build:

```bash
npm run build
npm run preview
```

## Deployment

I used BrowserRouter, so URLs are clean like `/products` and `/cart`.
For page refresh to work after deployment, I already added config
files for Netlify (`netlify.toml`) and Vercel (`vercel.json`).

Build command: `npm run build`
Output folder: `dist`

## Project structure

```text
src/
  components/   Header, Footer, ProductCard and other small parts
  pages/        Home, Products, Cart, Checkout and all other pages
  context/      ShopContext - main data of the shop
  data/         Backup product data
  utils/        Price, promo code and formatting functions
  styles/       CSS file
  App.jsx       All routes of the website
  main.jsx      Starting file of the app
```

## Screenshots

I will add screenshots after deployment.

## What I learned

In this project I learned how to work with API data, how to manage
cart and wishlist with Context API, how to do form validation, and
how to make a responsive website with plain CSS. I also learned how
localStorage can be used to save user data in the browser.

## Future work

- Connect my own backend with Node.js, Express and MongoDB
- Real login with hashed password
- Admin page for adding and editing products
- Real payment gateway

## Author

**Bharat Sharma**
AlmaBetter student. I developed this project as my capstone project.
