import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../Utils/CartSlice";
import toast from "react-hot-toast";
import Loader from "./Loader";

const ProductDetails = ({ theme }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const isDark = theme === "dark";

  useEffect(() => {
    setLoading(true);
    setError(false);
    setProduct(null);

    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Product not found");
        }

        return res.json();
      })
      .then((data) => {
        setProduct(data);
      })
      .catch((err) => {
        console.log(err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          isDark ? "bg-slate-950" : "bg-slate-100"
        }`}
      >
        <Loader />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div
        className={`min-h-screen flex flex-col items-center justify-center gap-5 ${
          isDark ? "bg-slate-950" : "bg-slate-100"
        }`}
      >
        <h2
          className={`text-2xl font-bold ${
            isDark ? "text-white" : "text-slate-800"
          }`}
        >
          Product Not Found
        </h2>

        <button
          onClick={() => navigate("/")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg cursor-pointer"
        >
          Back to Products
        </button>
      </div>
    );
  }

  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div
      className={`min-h-screen px-6 py-10 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <div
        className={`max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-md border p-6 md:p-10 ${
          isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"
        }`}
      >
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="text-indigo-500 font-semibold mb-8 hover:text-indigo-700 cursor-pointer"
        >
          ← Back to All Products
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Product Image */}
          <div
            className={`relative h-80 md:h-[450px] flex items-center justify-center rounded-xl p-6 ${
              isDark ? "bg-slate-700" : "bg-slate-50"
            }`}
          >
            <img
              src={product.images[0]}
              alt={product.title}
              className="w-full h-full object-contain"
            />

            <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
              {Math.round(product.discountPercentage)}% OFF
            </span>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            {/* Brand */}
            <span
              className={`text-sm font-semibold ${
                isDark ? "text-indigo-400" : "text-indigo-600"
              }`}
            >
              {product.brand || "Unbranded"}
            </span>

            {/* Title */}
            <h1
              className={`text-2xl md:text-3xl font-bold mt-2 ${
                isDark ? "text-white" : "text-slate-800"
              }`}
            >
              {product.title}
            </h1>

            {/* Category */}
            <span className="inline-block w-fit mt-4 px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full capitalize">
              {product.category}
            </span>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-4">
              <span className="text-yellow-500">★</span>

              <span
                className={`font-semibold ${
                  isDark ? "text-white" : "text-slate-800"
                }`}
              >
                {product.rating}
              </span>

              <span className="text-sm text-slate-500">
                ({product.reviews?.length || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 flex-wrap mt-6">
              <span className="text-3xl font-bold text-indigo-500">
                ${discountedPrice}
              </span>

              <span className="text-lg text-slate-400 line-through">
                ${product.price}
              </span>
            </div>

            <p className="text-sm text-green-600 font-medium mt-2">
              You save ${(product.price - Number(discountedPrice)).toFixed(2)}
            </p>

            {/* Stock */}
            <p
              className={`text-sm font-semibold mt-5 ${
                product.stock > 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              {product.stock > 0
                ? `In Stock (${product.stock} available)`
                : "Out of Stock"}
            </p>

            {/* Description */}
            <h2
              className={`text-lg font-semibold mt-6 ${
                isDark ? "text-white" : "text-slate-800"
              }`}
            >
              Product Description
            </h2>

            <p
              className={`text-sm leading-7 mt-2 ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {product.description}
            </p>

            {/* Add to Cart */}
            <button
              disabled={product.stock <= 0}
              onClick={() => {
                dispatch(addItem(product));
                toast.success("Product added to cart!");
              }}
              className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer"
            >
              {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
            </button>
            <button
              disabled={product.stock <= 0}
              onClick={() => {
                dispatch(addItem(product));
                navigate("/checkout");
              }}
              className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer"
            >
              {product.stock > 0 ? "Proceed Securely" : "Out of Stock"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
