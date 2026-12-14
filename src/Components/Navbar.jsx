import React from "react";
import { NavLink } from "react-router-dom";
import { Home, UserRound, ShoppingCart, Sun, Moon } from "lucide-react";
import { useSelector } from "react-redux";

const Navbar = ({
  selectedCategory,
  setSelectedCategory,
  categories,
  theme,
  toggleTheme,
}) => {
  const cartItems = useSelector((store) => store.Cart);

  const cartCount = cartItems.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
      isActive
        ? "bg-indigo-600 text-white shadow-md"
        : "text-slate-300 hover:bg-slate-700 hover:text-white"
    }`;

  return (
    <nav className="w-full bg-slate-900 shadow-lg px-8 py-4 flex items-center justify-center relative">
      {/* Center Navigation */}
      <div className="flex items-center gap-6">
        <NavLink to="/home" className={linkStyle}>
          <Home size={20} />
          <span>Home</span>
        </NavLink>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-slate-800 text-white px-4 py-2 rounded-lg outline-none border border-slate-700 cursor-pointer"
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <NavLink to="/profile" className={linkStyle}>
          <UserRound size={20} />
          <span>Profile</span>
        </NavLink>
      </div>

      <button
        onClick={toggleTheme}
        className="ml-4 flex items-center justify-center w-11 h-11 rounded-full 
  bg-slate-800 text-yellow-400 border border-slate-700
  hover:bg-slate-700 hover:scale-105 transition-all duration-300
  shadow-md"
        title={
          theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"
        }
      >
        {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
      </button>

      {/* Cart - Right Side */}
      <NavLink
        to="/cart"
        className={({ isActive }) =>
          `absolute right-8 p-3 rounded-full transition-all duration-300 ${
            isActive
              ? "bg-indigo-600 text-white"
              : "text-slate-300 hover:bg-indigo-600 hover:text-white"
          }`
        }
      >
        <ShoppingCart size={23} />

        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </NavLink>
    </nav>
  );
};

export default Navbar;
