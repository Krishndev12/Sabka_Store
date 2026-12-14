import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";

const Contact = ({ theme }) => {
  const isDark = theme === "dark";

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Success Screen
  if (submitted) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center px-5 py-12 ${
          isDark ? "bg-slate-950" : "bg-slate-100"
        }`}
      >
        <div className="w-full max-w-xl bg-slate-900 rounded-3xl shadow-2xl border border-green-500/40 p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 mx-auto rounded-full border-4 border-green-500 flex items-center justify-center">
            <Check size={48} className="text-green-500" strokeWidth={3} />
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-white mt-8">
            Message Submitted!
          </h1>

          <p className="text-slate-300 mt-4 leading-7">
            Thank you for contacting us. Your message has been successfully
            submitted. We appreciate your time and will get back to you soon.
          </p>

          {/* User Details */}
          <div className="mt-7 inline-block text-left bg-slate-800 border border-green-500/40 rounded-xl p-5 max-w-full">
            <p className="text-green-400 font-semibold">{formData.name}</p>

            <p className="text-slate-400 text-sm mt-2 break-all">
              {formData.email}
            </p>

            <p className="text-slate-400 text-sm mt-1">
              Subject: {formData.subject}
            </p>
          </div>

          {/* Button */}
          <button
            onClick={() => setSubmitted(false)}
            className="w-full mt-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-full transition-colors cursor-pointer"
          >
            SEND ANOTHER MESSAGE
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen px-5 py-12 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1
          className={`text-3xl md:text-4xl font-bold ${
            isDark ? "text-white" : "text-slate-800"
          }`}
        >
          Get In Touch
        </h1>

        <p className="text-slate-500 mt-4 leading-7">
          Have a question or need assistance? We'd love to hear from you. Send
          us a message and we'll get back to you.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="bg-indigo-600 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold">Contact Information</h2>

          <p className="text-indigo-100 text-sm mt-3 leading-6">
            Feel free to reach out to us. We're always happy to help.
          </p>

          <div className="space-y-8 mt-12">
            <div className="flex items-center gap-4">
              <Mail size={22} />
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-sm text-indigo-100">support@shopease.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone size={22} />
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-sm text-indigo-100">+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MapPin size={22} />
              <div>
                <p className="font-semibold">Address</p>
                <p className="text-sm text-indigo-100">New Delhi, India</p>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-indigo-400 pt-6">
            <p className="text-sm text-indigo-100">
              We appreciate your feedback and suggestions!
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div
          className={`lg:col-span-2 rounded-2xl shadow-md p-6 md:p-10 ${
            isDark ? "bg-slate-800" : "bg-white"
          }`}
        >
          <h2
            className={`text-2xl font-bold mb-7 ${
              isDark ? "text-white" : "text-slate-800"
            }`}
          >
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  className={`block text-sm font-semibold mb-2 ${
                    isDark ? "text-slate-200" : "text-slate-700"
                  }`}
                >
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className={`w-full p-3 rounded-lg border outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isDark
                      ? "bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                      : "bg-slate-50 border-slate-200 text-slate-800"
                  }`}
                />
              </div>

              <div>
                <label
                  className={`block text-sm font-semibold mb-2 ${
                    isDark ? "text-slate-200" : "text-slate-700"
                  }`}
                >
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className={`w-full p-3 rounded-lg border outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isDark
                      ? "bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                      : "bg-slate-50 border-slate-200 text-slate-800"
                  }`}
                />
              </div>
            </div>

            {/* Subject */}
            <div>
              <label
                className={`block text-sm font-semibold mb-2 ${
                  isDark ? "text-slate-200" : "text-slate-700"
                }`}
              >
                Subject
              </label>

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Enter subject"
                required
                className={`w-full p-3 rounded-lg border outline-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark
                    ? "bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    : "bg-slate-50 border-slate-200 text-slate-800"
                }`}
              />
            </div>

            {/* Message */}
            <div>
              <label
                className={`block text-sm font-semibold mb-2 ${
                  isDark ? "text-slate-200" : "text-slate-700"
                }`}
              >
                Your Message
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="5"
                required
                className={`w-full p-3 rounded-lg border outline-none resize-none focus:ring-2 focus:ring-indigo-500 ${
                  isDark
                    ? "bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
                    : "bg-slate-50 border-slate-200 text-slate-800"
                }`}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors cursor-pointer"
            >
              Send Message
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
