import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import logo from "../assets/Emblem.svg";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-[#ffe6ec]/80 border-b border-[#f7b7c6] shadow-sm font-lora text-[#8b1c2e] sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center">
        
        {/* Logo / Brand */}
        <Link
          to="/"
          className="flex items-center space-x-3 font-playfair text-3xl sm:text-4xl text-[#8b1c2e] tracking-wide hover:text-[#d63359] transition-colors duration-300"
        >
          <img
            src={logo}
            alt="PinkVerse Emblem"
            className="h-10 sm:h-12 w-auto"
          />
          <span>PinkVerse</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {user ? (
            <>
              {/* Welcome text */}
              <span className="hidden sm:block text-sm sm:text-base text-[#8b1c2e]/80">
                Welcome,{" "}
                <span className="font-semibold text-[#8b1c2e]">
                  {user.username}
                </span>
              </span>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="text-[#8b1c2e] border border-transparent hover:border-[#d63359]/40 hover:text-[#d63359]
                           px-4 py-2 rounded-md text-sm font-medium transition-all duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link
                to="/login"
                className="text-[#8b1c2e] hover:text-[#d63359] px-3 py-2 text-sm font-medium transition-colors"
              >
                Login
              </Link>

              {/* Register */}
              <Link
                to="/register"
                className="bg-[#8b1c2e] text-white px-4 py-2 rounded-md text-sm font-semibold
                           hover:bg-[#6d1423] transition-all duration-300 shadow-sm"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
