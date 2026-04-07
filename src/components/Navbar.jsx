import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full sticky top-0 z-50 bg-[#fffef8] shadow-md">
      <div className="relative max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Red margin line */}
        {/* <div className="absolute left-6 top-0 h-full w-[2px] bg-red-400 opacity-60"></div> */}

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 tracking-wide pl-6">
          📒 NoteBook
        </h1>

        {/* Tabs */}
        <div className="flex gap-3 text-base font-medium">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-4 py-1.5 rounded-md transition ${
                isActive
                  ? "bg-yellow-200 text-gray-900 shadow"
                  : "text-gray-600 hover:bg-gray-200"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/pastes"
            className={({ isActive }) =>
              `px-4 py-1.5 rounded-md transition ${
                isActive
                  ? "bg-yellow-200 text-gray-900 shadow"
                  : "text-gray-600 hover:bg-gray-200"
              }`
            }
          >
            Pastes
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
