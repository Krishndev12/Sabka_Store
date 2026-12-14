import React from "react";
import { NavLink } from "react-router-dom";
import { Home, UserRound, ShoppingCart, Sun, Moon, Menu } from "lucide-react";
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
    `flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
      isActive
        ? "bg-indigo-600 text-white shadow-md"
        : "text-slate-300 hover:bg-slate-700 hover:text-white"
    }`;

  return (
    <nav className="w-full bg-slate-900 shadow-lg px-4 sm:px-6 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Logo / Home */}
        <NavLink to="/home" className={linkStyle}>
          <Home size={20} />
          <span className="hidden sm:inline">Home</span>
        </NavLink>

        {/* Center Navigation */}
        <div className="flex items-center gap-2 sm:gap-4">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-800 text-white px-2 sm:px-4 py-2 rounded-lg outline-none border border-slate-700 cursor-pointer text-sm sm:text-base max-w-[145px] sm:max-w-none"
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
            <span className="hidden sm:inline">Profile</span>
          </NavLink>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-800 text-yellow-400 border border-slate-700 hover:bg-slate-700 transition-all duration-300 shadow-md"
            title={
              theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"
            }
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Cart */}
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative p-3 rounded-full transition-all duration-300 ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-slate-300 hover:bg-indigo-600 hover:text-white"
              }`
            }
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
