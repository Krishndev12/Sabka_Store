import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Checkout = ({ theme }) => {
  const cart = useSelector((store) => store.Cart);
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const isDark = theme === "dark";

  const totalAmount = cart.reduce((total, item) => {
    const discountedPrice =
      item.price - (item.price * item.discountPercentage) / 100;

    return total + discountedPrice * item.quantity;
  }, 0);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    // Demo order confirmation only
    setOrderPlaced(true);
    toast.success("Demo order placed successfully!");
  };

  if (orderPlaced) {
    return (
      <div
        className={`min-h-screen flex flex-col items-center justify-center px-5 ${
          isDark ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-800"
        }`}
      >
        <div
          className={`max-w-lg w-full text-center p-10 rounded-2xl shadow-lg ${
            isDark ? "bg-slate-800" : "bg-white"
          }`}
        >
          <div className="text-6xl text-green-500 mb-5">✓</div>

          <h1 className="text-3xl font-bold mb-3">Order Confirmed!</h1>

          <p className="text-slate-500 mb-6">
            Your demo order has been placed successfully. No real payment was
            processed.
          </p>

          <p className="font-semibold mb-6">
            Total Paid: ${totalAmount.toFixed(2)}
          </p>

          <button
            onClick={() => navigate("/")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3 rounded-lg font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div
        className={`min-h-screen flex flex-col items-center justify-center gap-5 ${
          isDark ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-800"
        }`}
      >
        <h2 className="text-2xl font-bold">Your Cart is Empty</h2>

        <button
          onClick={() => navigate("/")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen px-5 py-10 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <h1
          className={`text-3xl font-bold mb-8 ${
            isDark ? "text-white" : "text-slate-800"
          }`}
        >
          Secure Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleSubmit}
              className={`p-6 md:p-8 rounded-2xl shadow-md ${
                isDark ? "bg-slate-800" : "bg-white"
              }`}
            >
              <h2
                className={`text-xl font-bold mb-6 ${
                  isDark ? "text-white" : "text-slate-800"
                }`}
              >
                Shipping Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { name: "name", label: "Full Name", type: "text" },
                  { name: "email", label: "Email Address", type: "email" },
                  { name: "phone", label: "Phone Number", type: "tel" },
                  { name: "pincode", label: "PIN Code", type: "text" },
                  { name: "city", label: "City", type: "text" },
                  { name: "state", label: "State", type: "text" },
                ].map((field) => (
                  <div key={field.name}>
                    <label
                      className={`block text-sm font-semibold mb-2 ${
                        isDark ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      {field.label}
                    </label>

                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      className={`w-full p-3 rounded-lg border outline-none focus:border-indigo-500 ${
                        isDark
                          ? "bg-slate-700 border-slate-600 text-white"
                          : "bg-slate-50 border-slate-300 text-slate-800"
                      }`}
                    />
                  </div>
                ))}

                <div className="md:col-span-2">
                  <label
                    className={`block text-sm font-semibold mb-2 ${
                      isDark ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    Full Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="3"
                    className={`w-full p-3 rounded-lg border outline-none focus:border-indigo-500 ${
                      isDark
                        ? "bg-slate-700 border-slate-600 text-white"
                        : "bg-slate-50 border-slate-300 text-slate-800"
                    }`}
                  />
                </div>
              </div>

              {/* Payment Method */}
              <h2
                className={`text-xl font-bold mt-8 mb-5 ${
                  isDark ? "text-white" : "text-slate-800"
                }`}
              >
                Payment Method
              </h2>

              <div className="flex flex-col sm:flex-row gap-4">
                {["UPI", "Card", "Cash on Delivery"].map((method) => (
                  <label
                    key={method}
                    className={`flex items-center gap-2 p-4 rounded-lg border cursor-pointer ${
                      paymentMethod === method
                        ? "border-indigo-500 bg-indigo-500/10"
                        : isDark
                          ? "border-slate-600"
                          : "border-slate-200"
                    } ${isDark ? "text-white" : "text-slate-700"}`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />

                    {method}
                  </label>
                ))}
              </div>

              <button
                type="submit"
                className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-lg transition-colors"
              >
                Pay & Confirm Order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div
              className={`p-6 rounded-2xl shadow-md sticky top-24 ${
                isDark ? "bg-slate-800" : "bg-white"
              }`}
            >
              <h2
                className={`text-xl font-bold mb-6 ${
                  isDark ? "text-white" : "text-slate-800"
                }`}
              >
                Order Summary
              </h2>

              <div className="space-y-5">
                {cart.map((item) => {
                  const price =
                    item.price - (item.price * item.discountPercentage) / 100;

                  return (
                    <div key={item.id} className="flex gap-4">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-16 h-16 object-contain rounded-lg bg-slate-100"
                      />

                      <div className="flex-1">
                        <h3
                          className={`font-semibold text-sm ${
                            isDark ? "text-white" : "text-slate-800"
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p className="text-sm text-slate-500">
                          Qty: {item.quantity}
                        </p>

                        <p className="text-indigo-500 font-semibold">
                          ${(price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="border-t border-slate-300 mt-6 pt-5">
                <div
                  className={`flex justify-between text-lg font-bold ${
                    isDark ? "text-white" : "text-slate-800"
                  }`}
                >
                  <span>Total</span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>

                <p className="text-xs text-slate-500 mt-3">
                  Demo checkout. No actual payment will be charged.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
