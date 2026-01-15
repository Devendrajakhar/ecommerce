import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Orders from "./pages/Orders.jsx";
import Product from "./pages/Product.jsx";
import Cart from "./pages/Cart.jsx";
import Collection from "./pages/Collection.jsx";
import Contact from "./pages/Contact.jsx";
import PlaceOrder from "./pages/PlaceOrder.jsx";
import Login from "./pages/Login.jsx";
import Navbar from "./components/Navbar.jsx";

const App = () => {
  return (
    <div className="px-4 md:px-[7-vw] lg:px-[9vw] sm:px-[5vw]">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:productId" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/collection/:type" element={<Collection />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
};

export default App;
