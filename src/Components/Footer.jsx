import React from "react";
import { ShoppingBag, Mail, Phone, MapPin, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = ({ theme }) => {
  const isDark = theme === "dark";

  return (
    <footer
      className={`${
        isDark ? "bg-slate-900 text-slate-300" : "bg-slate-900 text-slate-300"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        {/* Footer Main Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <ShoppingBag size={30} className="text-indigo-400" />

              <h2 className="text-2xl font-bold text-white">
                Shop<span className="text-indigo-400">Ease</span>
              </h2>
            </Link>

            <p className="text-sm leading-7 text-slate-400 mt-5">
              Your one-stop destination for quality products at amazing prices.
              Enjoy a simple and convenient shopping experience with ShopEase.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-indigo-400 transition">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="hover:text-indigo-400 transition"
                >
                  My Profile
                </Link>
              </li>

              <li>
                <Link to="/cart" className="hover:text-indigo-400 transition">
                  Shopping Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-indigo-400 transition"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm">
              <li className="hover:text-indigo-400 transition cursor-pointer">
                Help Center
              </li>

              <li className="hover:text-indigo-400 transition cursor-pointer">
                Shipping Information
              </li>

              <li className="hover:text-indigo-400 transition cursor-pointer">
                Return Policy
              </li>

              <li className="hover:text-indigo-400 transition cursor-pointer">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-5">
              Get In Touch
            </h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-indigo-400 shrink-0" />
                <span>support@shopease.com</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="text-indigo-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-indigo-400 shrink-0 mt-1" />
                <span>New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 mt-12 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <p className="text-center">
              © {new Date().getFullYear()} ShopEase. All rights reserved.
            </p>

            <p className="flex items-center gap-2">
              Made with
              <Heart size={16} className="text-red-500 fill-red-500" />
              in India
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
