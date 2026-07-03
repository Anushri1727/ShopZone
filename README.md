# ShopZone — E-Commerce UI

A fully functional e-commerce frontend built with React, MUI, and Tailwind CSS.
Live demo: [[shopzone.vercel.app](https://sports-shop-zone.vercel.app/)]

## Features
- Product listing with search, category filters, and sort
- Product detail page with quantity selector
- Cart with add/remove/update quantity — persists on refresh
- Checkout with form validation and simulated order submission
- Responsive design — works on mobile, tablet, desktop

## Tech Stack
| Tech | Usage |
|------|-------|
| React 18 | UI library |
| Vite | Build tool |
| MUI v6 | Component library |
| Tailwind CSS v3 | Utility styling |
| React Router v6 | Client-side routing |
| Context API + useReducer | Cart state management |
| localStorage | Cart persistence |
| react-hot-toast | Notifications |

## Key Concepts Used
- `useReducer` for predictable cart state (ADD, REMOVE, UPDATE_QTY, CLEAR)
- `useContext` + custom `useCart()` hook — no prop drilling
- `useMemo` for filtered/sorted product list performance
- Controlled components + form validation with regex
- `async/await` with simulated API for order submission
- `useParams` for dynamic product detail routing
- localStorage sync via `useEffect`

## Getting Started
```bash
git clone https://github.com/YOUR_USERNAME/shopzone
cd shopzone
npm install
npm run dev
```

## Project Structure
```
src/
├── components/    # Reusable UI (Navbar, ProductCard, CartItem)
├── pages/         # Route-level components
├── context/       # CartContext with useReducer
├── hooks/         # useCart, useProducts custom hooks
├── data/          # Mock product data
└── utils/         # formatPrice helper
```