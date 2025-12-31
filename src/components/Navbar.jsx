import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { name: "Today", path: "/dashboard", icon: "🏠" },
    { name: "Stats", path: "/analytics", icon: "📊" },
    { name: "Goals", path: "/goals", icon: "🎯" },
    { name: "Journal", path: "/journal", icon: "📝" },
    { name: "Profile", path: "/profile", icon: "👤" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate("/dashboard")}
          >
            <span className="text-3xl">🚀</span>
            <span className="text-2xl font-bold text-primary">LevelUp</span>
          </div>

          {/* Navigation Links */}
          <div className="flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                  isActive(item.path)
                    ? "bg-primary text-white"
                    : "text-charcoal hover:bg-gray-100"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <button className="text-2xl hover:scale-110 transition-transform">
              🔔
            </button>
            <button className="text-2xl hover:scale-110 transition-transform">
              ⚙️
            </button>
            <button
              className="text-2xl hover:scale-110 transition-transform"
              onClick={() => navigate("/profile")}
            >
              👤
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
