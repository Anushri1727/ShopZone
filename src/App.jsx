import { BrowserRouter, Route, Routes } from "react-router-dom"
import ProductsPage from "./pages/ProductsPage"
import ProductDetailsPage from "./pages/ProductDetailPage"
import CartPage from "./pages/Cartpage"
import CheckoutPage from "./pages/CheckoutPage"
import Navbar from "./components/Navbar/Navbar"
import {CartProvider}  from "./context/CartContext"
import { Toaster } from "react-hot-toast"
function App(){
  return (
    <CartProvider>
    <BrowserRouter>
    <Toaster                         
          position="top-right"
          toastOptions={{ duration: 2000 }}
        />
    <Navbar/>
      <Routes>
        <Route path="/" element={<ProductsPage/>} />
        <Route path="/product/:id" element={<ProductDetailsPage/>} />
        <Route path="/cart" element={<CartPage/>} />
        <Route path="/checkout" element={<CheckoutPage/>} />
      </Routes>
    </BrowserRouter>
    </CartProvider>
  )
}
export default App