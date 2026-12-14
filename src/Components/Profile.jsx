import React from "react";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  Settings,
  LogOut,
  Pencil,
  ShoppingBag,
} from "lucide-react";

const Profile = ({ theme }) => {
  const isDark = theme === "dark";

  const cardStyle = isDark
    ? "bg-slate-800 border border-slate-700"
    : "bg-white";

  const headingStyle = isDark ? "text-white" : "text-slate-800";
  const textStyle = isDark ? "text-slate-400" : "text-slate-500";
  const valueStyle = isDark ? "text-slate-200" : "text-slate-700";

  return (
    <div
      className={`min-h-screen px-5 py-10 ${
        isDark ? "bg-slate-950" : "bg-slate-100"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="mb-8">
          <h1 className={`text-3xl font-bold ${headingStyle}`}>My Profile</h1>
          <p className={`${textStyle} mt-2`}>
            Manage your account and preferences
          </p>
        </div>

        {/* Profile Card */}
        <div className={`${cardStyle} rounded-2xl shadow-md p-8 mb-8`}>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-28 h-28 rounded-full bg-indigo-100 flex items-center justify-center">
              <UserRound size={55} className="text-indigo-600" />
            </div>

            <div className="text-center sm:text-left flex-1">
              <h2 className={`text-2xl font-bold ${headingStyle}`}>
                Krishna Kumar
              </h2>
              <p className={`${textStyle} mt-1`}>krishna@example.com</p>
              <span className="inline-block mt-3 px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                Premium Member
              </span>
            </div>

            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl transition">
              <Pencil size={17} />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div
            className={`${cardStyle} p-6 rounded-2xl shadow-sm flex items-center gap-4`}
          >
            <div className="bg-indigo-100 p-4 rounded-xl">
              <ShoppingBag className="text-indigo-600" size={25} />
            </div>
            <div>
              <p className={`${textStyle} text-sm`}>Total Orders</p>
              <h3 className={`text-2xl font-bold ${headingStyle}`}>12</h3>
            </div>
          </div>

          <div
            className={`${cardStyle} p-6 rounded-2xl shadow-sm flex items-center gap-4`}
          >
            <div className="bg-pink-100 p-4 rounded-xl">
              <Heart className="text-pink-600" size={25} />
            </div>
            <div>
              <p className={`${textStyle} text-sm`}>Wishlist</p>
              <h3 className={`text-2xl font-bold ${headingStyle}`}>08</h3>
            </div>
          </div>

          <div
            className={`${cardStyle} p-6 rounded-2xl shadow-sm flex items-center gap-4`}
          >
            <div className="bg-emerald-100 p-4 rounded-xl">
              <Package className="text-emerald-600" size={25} />
            </div>
            <div>
              <p className={`${textStyle} text-sm`}>Delivered</p>
              <h3 className={`text-2xl font-bold ${headingStyle}`}>10</h3>
            </div>
          </div>
        </div>

        {/* Account Details */}
        <div className={`${cardStyle} rounded-2xl shadow-md p-8 mb-8`}>
          <h2 className={`text-xl font-bold ${headingStyle} mb-6`}>
            Personal Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
            <div className="flex items-center gap-4">
              <div className="bg-indigo-50 p-3 rounded-xl">
                <UserRound className="text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Full Name</p>
                <p className={`font-medium ${valueStyle}`}>Krishna Kumar</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-indigo-50 p-3 rounded-xl">
                <Mail className="text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Email Address</p>
                <p className={`font-medium ${valueStyle}`}>
                  krishna@example.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-indigo-50 p-3 rounded-xl">
                <Phone className="text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Phone Number</p>
                <p className={`font-medium ${valueStyle}`}>+91 98765 43210</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-indigo-50 p-3 rounded-xl">
                <MapPin className="text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Location</p>
                <p className={`font-medium ${valueStyle}`}>New Delhi, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Account Settings */}
        <div className={`${cardStyle} rounded-2xl shadow-md p-6`}>
          <h2 className={`text-xl font-bold ${headingStyle} mb-5`}>
            Account Settings
          </h2>

          <div className="space-y-3">
            <button
              className={`w-full flex items-center justify-between p-4 rounded-xl transition ${
                isDark ? "hover:bg-slate-700" : "hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Settings
                  className={isDark ? "text-slate-300" : "text-slate-600"}
                />
                <span className={`font-medium ${valueStyle}`}>Settings</span>
              </div>
              <span className={textStyle}>→</span>
            </button>

            <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-red-500/10 transition">
              <div className="flex items-center gap-3">
                <LogOut className="text-red-500" />
                <span className="font-medium text-red-500">Logout</span>
              </div>
              <span className="text-red-400">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
