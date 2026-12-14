import React, { useState, useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import Profile from "./Components/Profile";
import Cart from "./Components/Cart";
import Navbar from "./Components/Navbar";
Profile;
Cart;
const App = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [categories, setCategories] = useState([]);

  // const [theme, setTheme] = useState("light");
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
                toggleTheme={toggleTheme}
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
                toggleTheme={toggleTheme}
              />
            }
          />
          <Route
            path="/profile"
            element={<Profile theme={theme} toggleTheme={toggleTheme} />}
          />
          <Route
            path="/cart"
            element={<Cart theme={theme} toggleTheme={toggleTheme} />}
          />
        </Routes>
      </div>
    </>
  );
};

export default App;
