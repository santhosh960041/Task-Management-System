import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Zap, Settings, ChevronDown, LogOut } from "lucide-react";

const Navbar = ({ user = {}, onLogout }) => {
  const navigate = useNavigate();
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleMenuToggle = () => setMenuOpen((prev) => !prev);
  const handleLogout = () => {
    setMenuOpen(false);
    onLogout();
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur-md shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-tr from-purple-500 via-fuchsia-500 to-indigo-500 shadow-md transform hover:scale-105 transition-transform duration-300">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-gray-800 hover:text-purple-600 transition-colors">
            Taskflow
          </h1>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-4">

          {/* User Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={handleMenuToggle}
              className="flex items-center gap-2 px-3 py-2 rounded-full cursor-pointer hover:bg-purple-50 transition-colors duration-300 border border-transparent hover:border-gray-200"
            >
              {/* Avatar */}
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt="avatar"
                  className="w-9 h-9 rounded-full shadow-sm"
                />
              ) : (
                <div className="w-9 h-9 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-fuchsia-500 text-white font-semibold shadow-md">
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
              )}

              {/* User info */}
              <div className="hidden md:flex flex-col text-left">
                <span className="text-sm font-medium text-gray-800">
                  {user?.name || "User"}
                </span>
                <span className="text-xs text-gray-500">
                  {user?.email || "email@example.com"}
                </span>
              </div>

              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown */}
            {menuOpen && (
              <ul className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50 animate-fadeIn">
                <li>
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/profile");
                    }}
                    className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 hover:bg-purple-50 text-sm"
                  >
                    <Settings className="w-4 h-4" />
                    Profile Settings
                  </button>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 w-full px-4 py-2 text-red-600 hover:bg-red-50 text-sm"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
