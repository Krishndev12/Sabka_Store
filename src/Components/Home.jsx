import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import { useDispatch } from "react-redux";
import { addItem } from "../Utils/CartSlice";

const api = "https://dummyjson.com/products";

const Home = ({ selectedCategory, setCategories, theme }) => {
  const [prod, setProd] = useState([]);

  const dispatch = useDispatch();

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
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                isDark ? "bg-slate-800" : "bg-white"
              }`}
            >
              {/* Product Image */}
              <div
                className={`h-56 flex items-center justify-center p-5 ${
                  isDark ? "bg-slate-700" : "bg-slate-50"
                }`}
              >
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Product Details */}
              <div className="p-5">
                <h2
                  className={`text-lg font-semibold line-clamp-1 ${
                    isDark ? "text-white" : "text-slate-800"
                  }`}
                >
                  {item.title}
                </h2>

                <span className="inline-block mt-2 px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full capitalize">
                  {item.category}
                </span>

                <p
                  className={`text-sm mt-2 line-clamp-2 min-h-10 ${
                    isDark ? "text-slate-400" : "text-slate-500"
                  }`}
                >
                  {item.description}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-xl font-bold text-indigo-500">
                    ${item.price}
                  </span>

                  <button
                    onClick={() => dispatch(addItem(item))}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default Home;
