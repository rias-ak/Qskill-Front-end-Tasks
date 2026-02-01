import { NavLink } from "react-router-dom";
import { Home, User, FileText, Settings } from "lucide-react";

const linkClasses = ({ isActive }) =>
  `flex items-center space-x-2 px-4 py-2 rounded-lg transition
   ${isActive ? "bg-blue-100 text-blue-600" : "hover:bg-gray-100"}`;

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md mb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg" />
            <span className="font-bold text-xl">CustomRouter</span>
          </NavLink>

          {/* Links */}
          <div className="hidden md:flex space-x-1">

            <NavLink to="/" className={linkClasses}>
              <Home className="w-4 h-4" />
              <span>Home</span>
            </NavLink>

            <NavLink to="/about" className={linkClasses}>
              <FileText className="w-4 h-4" />
              <span>About</span>
            </NavLink>

            <NavLink to="/users" className={linkClasses}>
              <User className="w-4 h-4" />
              <span>Users</span>
            </NavLink>

            <NavLink to="/settings" className={linkClasses}>
              <Settings className="w-4 h-4" />
              <span>Settings</span>
            </NavLink>

          </div>

        </div>
      </div>
    </nav>
  );
}
