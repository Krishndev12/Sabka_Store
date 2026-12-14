import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import { useDispatch } from "react-redux";
import { addItem } from "../Utils/CartSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const api = "https://dummyjson.com/products";

const Home = ({ selectedCategory, setCategories, theme }) => {
  const [prod, setProd] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isDark = theme === "dark";

  useEffect(() => {
    fetch(api)
      .then((res) => res.json())
      .then((d) => {
        setProd(d.products);

        const uniqueCategories = [
          ...new Set(d.products.map((item) => item.category)),
        ];

        setCategories(uniqueCategories);
      })
      .catch((err) => console.log(err));
  }, []);

  const filteredProducts =
    selectedCategory === "all"
      ? prod
      : prod.filter((item) => item.category === selectedCategory);

  return (
    <div
      className={`min-h-screen px-6 py-10 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <h1
        className={`text-3xl font-bold text-center mb-10 ${
          isDark ? "text-white" : "text-slate-800"
        }`}
      >
        Our Products
      </h1>

      {prod.length > 0 ? (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((item) => {
            const discountedPrice = (
              item.price -
              (item.price * item.discountPercentage) / 100
            ).toFixed(2);

            return (
              <div
                key={item.id}
                onClick={() => navigate(`/product/${item.id}`)}
                className={`cursor-pointer rounded-2xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "bg-slate-800 border-slate-700"
                    : "bg-white border-slate-200"
                }`}
              >
                {/* Product Image */}
                <div
                  className={`relative h-64 flex items-center justify-center p-6 ${
                    isDark ? "bg-slate-700" : "bg-slate-50"
                  }`}
                >
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="h-full w-full object-contain transition-transform duration-300 hover:scale-105"
                  />

                  {/* Discount Badge */}
                  <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    {Math.round(item.discountPercentage)}% OFF
                  </span>

                  {/* Availability Badge */}
                  <span
                    className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-full ${
                      item.stock > 0
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                {/* Product Details */}
                <div className="p-5">
                  {/* Brand and Category */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-sm font-semibold ${
                        isDark ? "text-indigo-400" : "text-indigo-600"
                      }`}
                    >
                      {item.brand || "Unbranded"}
                    </span>

                    <span className="text-xs font-medium capitalize bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>

                  {/* Product Title */}
                  <h2
                    className={`text-lg font-bold mt-3 line-clamp-1 ${
                      isDark ? "text-white" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h2>

                  {/* Description */}
                  <p
                    className={`text-sm mt-2 line-clamp-2 min-h-10 ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {item.description}
                  </p>

                  {/* Rating and Reviews */}
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-yellow-500 text-sm">★</span>

                    <span
                      className={`text-sm font-semibold ${
                        isDark ? "text-white" : "text-slate-800"
                      }`}
                    >
                      {item.rating}
                    </span>

                    <span className="text-xs text-slate-500">
                      ({item.reviews?.length || 0} reviews)
                    </span>
                  </div>

                  {/* Price and Add to Cart */}
                  <div className="flex items-center justify-between gap-3 mt-5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold text-indigo-500">
                          ${discountedPrice}
                        </span>

                        <span className="text-sm text-slate-400 line-through">
                          ${item.price}
                        </span>
                      </div>

                      <p className="text-xs text-green-600 font-medium mt-1">
                        You save $
                        {(item.price - Number(discountedPrice)).toFixed(2)}
                      </p>
                    </div>

                    <button
                      disabled={item.stock <= 0}
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(addItem(item));
                        toast.success("Product added to cart!");
                      }}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors duration-200 cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default Home;
