import React, { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./Components/Home";
import Profile from "./Components/Profile";
import Cart from "./Components/Cart";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Contact from "./Components/Contact";
import ProductDetails from "./Components/ProductDetails";
import Checkout from "./Components/Checkout";
import { Toaster } from "react-hot-toast";

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 2000,
          style: {
            borderRadius: "10px",
            background: "#333",
            color: "#fff",
          },
        }}
      />

      <div>
        <Navbar
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                selectedCategory={selectedCategory}
                setCategories={setCategories}
                theme={theme}
              />
            }
          />

          <Route
            path="/home"
            element={
              <Home
                selectedCategory={selectedCategory}
                setCategories={setCategories}
                theme={theme}
              />
            }
          />

          <Route
            path="/product/:id"
            element={<ProductDetails theme={theme} />}
          />

          <Route
            path="/profile"
            element={<Profile theme={theme} toggleTheme={toggleTheme} />}
          />

          <Route
            path="/cart"
            element={<Cart theme={theme} toggleTheme={toggleTheme} />}
          />

          <Route path="/contact" element={<Contact theme={theme} />} />

          <Route path="/checkout" element={<Checkout theme={theme} />} />
        </Routes>

        <Footer theme={theme} />
      </div>
    </>
  );
};

export default App;
