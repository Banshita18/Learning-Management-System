
import React from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Home, BookOpen, LayoutDashboard } from "lucide-react";

const Sidebar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen">
      {" "}
      <div className="w-[250px] sm:w-[300px] bg-gradient-to-b from-gray-900 to-gray-800 text-white shadow-xl p-6 sticky top-0 h-screen transition-all duration-300">
        <div className="flex items-center gap-3 mb-8">
          <Home className="h-7 w-7 text-blue-500" />
          <h2 className="text-2xl font-bold">Admin Panel</h2>
        </div>

        <div className="space-y-6">
          <Link
            to="/admin/dashboard"
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive("/admin/dashboard")
                ? "bg-blue-500 text-white shadow-md"
                : "hover:bg-gray-700"
            }`}
          >
            <LayoutDashboard className="h-5 w-5" />
            <span className="text-lg">Dashboard</span>
          </Link>

          <Link
            to="/admin/courses"
            className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
              isActive("/admin/courses")
                ? "bg-blue-500 text-white shadow-md"
                : "hover:bg-gray-700"
            }`}
          >
            <BookOpen className="h-5 w-5" />
            <span className="text-lg">Courses</span>
          </Link>
        </div>
      </div>
      <div className="flex-1 bg-gray-950 p-10 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
};

export default Sidebar;
