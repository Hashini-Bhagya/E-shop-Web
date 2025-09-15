import { Home } from 'lucide-react'
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home2 from "./pages/Home2"
import ProductDetails from "./pages/ProductDetails"
import CartPage from "./pages/CartPage"
import Navbar from './Components/Navbar'

function App() {
  return <BrowserRouter>
  <Navbar />
  <Routes>
    <Route path="/" element={<Home2 />} />
    <Route path="/Product" element={<ProductDetails />} />
    <Route path="/Cart" element={<CartPage />} />

  </Routes>
  </BrowserRouter>
}

export default App