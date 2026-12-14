import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import {
  removeItem,
  increaseQuantity,
  decreaseQuantity,
} from "../Utils/CartSlice";
import toast from "react-hot-toast";

const Cart = ({ theme }) => {
  const data = useSelector((store) => store.Cart);
  const dispatch = useDispatch();

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen px-6 py-10 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <h1
          className={`text-3xl font-bold mb-8 ${
            isDark ? "text-white" : "text-slate-800"
          }`}
        >
          Shopping Cart
        </h1>

        {data.length > 0 ? (
          <div className="space-y-5">
            {data.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl shadow-md p-5 flex flex-col sm:flex-row items-center gap-6 border ${
                  isDark
                    ? "bg-slate-800 border-slate-700"
                    : "bg-white border-slate-200"
                }`}
              >
                {/* Product Image */}
                <div
                  className={`w-32 h-32 rounded-xl p-3 flex items-center justify-center ${
                    isDark ? "bg-slate-700" : "bg-slate-50"
                  }`}
                >
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 text-center sm:text-left">
                  <h2
                    className={`text-lg font-semibold ${
                      isDark ? "text-white" : "text-slate-800"
                    }`}
                  >
                    {item.title}
                  </h2>

                  <p className="text-indigo-500 font-bold mt-2">
                    ${item.price}
                  </p>

                  <p
                    className={`text-sm mt-1 ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    Quantity: {item.quantity}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      if (item.quantity === 1) {
                        dispatch(decreaseQuantity(item));
                        toast.success("Product removed from cart!");
                      } else {
                        dispatch(decreaseQuantity(item));
                        toast.success("Quantity decreased!");
                      }
                    }}
                    className={`p-2 rounded-lg transition ${
                      isDark
                        ? "bg-slate-700 text-white hover:bg-slate-600"
                        : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                    }`}
                  >
                    <Minus size={18} />
                  </button>

                  <span
                    className={`font-semibold ${
                      isDark ? "text-white" : "text-slate-800"
                    }`}
                  >
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => {
                      dispatch(increaseQuantity(item));
                      toast.success("Quantity increased!");
                    }}
                    className={`p-2 rounded-lg transition ${
                      isDark
                        ? "bg-slate-700 text-white hover:bg-slate-600"
                        : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                    }`}
                  >
                    <Plus size={18} />
                  </button>
                </div>

                {/* Remove Button */}
                <button
                  onClick={() => {
                    dispatch(removeItem(item));
                    toast.success("Product removed from cart!");
                  }}
                  className="p-3 text-red-500 hover:bg-red-500/10 rounded-xl transition"
                  title="Remove item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}

            {/* Total */}
            <div
              className={`rounded-2xl shadow-md p-6 flex justify-between items-center border ${
                isDark
                  ? "bg-slate-800 border-slate-700"
                  : "bg-white border-slate-200"
              }`}
            >
              <h2
                className={`text-xl font-bold ${
                  isDark ? "text-white" : "text-slate-800"
                }`}
              >
                Total Amount
              </h2>

              <p className="text-2xl font-bold text-indigo-500">
                $
                {data
                  .reduce((total, item) => {
                    return total + item.price * item.quantity;
                  }, 0)
                  .toFixed(2)}
              </p>
            </div>
          </div>
        ) : (
          /* Empty Cart */
          <div
            className={`rounded-2xl shadow-md p-12 text-center border ${
              isDark
                ? "bg-slate-800 border-slate-700"
                : "bg-white border-slate-200"
            }`}
          >
            <ShoppingCart size={55} className="mx-auto text-slate-400" />

            <h2
              className={`text-2xl font-bold mt-5 ${
                isDark ? "text-white" : "text-slate-800"
              }`}
            >
              Your Cart is Empty
            </h2>

            <p
              className={`mt-2 ${isDark ? "text-slate-400" : "text-slate-500"}`}
            >
              Looks like you haven't added anything yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
