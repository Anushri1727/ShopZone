import { BrowserRouter, Route, Routes } from "react-router-dom"
import ProductsPage from "./pages/ProductsPage"
import ProductDetailsPage from "./pages/ProductDetailPage"
import CartPage from "./pages/Cartpage"
import CheckoutPage from "./pages/CheckoutPage"
import Navbar from "./components/Navbar/Navbar"

function App(){
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<ProductsPage/>} />
        <Route path="/product/:id" element={<ProductDetailsPage/>} />
        <Route path="/cart" element={<CartPage/>} />
        <Route path="/checkout" element={<CheckoutPage/>} />
      </Routes>
    </BrowserRouter>
  )
}
export default App