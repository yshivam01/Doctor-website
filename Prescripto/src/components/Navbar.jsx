import React, { useContext, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();

  const { token, setToken, userData, setUserData } =
    useContext(AppContext);

  const [showMenu, setShowMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    setToken(false);
    setUserData(false);
    setShowProfileMenu(false);
    setShowMenu(false);
    navigate("/");
  };

  const goTo = (path) => {
    navigate(path);
    setShowMenu(false);
    setShowProfileMenu(false);
  };

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ALL DOCTORS", path: "/doctors" },
    { name: "ABOUT", path: "/about" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <nav className="flex items-center justify-between py-4 mb-5 border-b border-gray-300 relative">

      {/* LOGO */}
      <img
        onClick={() => navigate("/")}
        className="w-32 sm:w-36 md:w-40 lg:w-44 cursor-pointer"
        src={assets.logo}
        alt="Prescripto"
      />

      {/* DESKTOP NAVIGATION */}
      <ul className="hidden lg:flex items-center gap-5 xl:gap-7 font-medium text-sm">
        {navLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `py-2 hover:text-blue-600 transition ${
                isActive ? "text-blue-600" : "text-gray-700"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </ul>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-3 sm:gap-4">

        {!token ? (
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-500 text-white px-4 sm:px-6 md:px-8 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium hover:opacity-90 transition-all"
          >
            Login / Sign Up
          </button>
        ) : (
          <div className="relative">

            <div
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover"
                src={userData?.image || assets.profile_pic}
                alt="Profile"
              />

              <img
                className="w-2.5"
                src={assets.dropdown_icon}
                alt="Dropdown"
              />
            </div>

            {showProfileMenu && (
              <div className="absolute top-10 right-0 pt-3 z-40">
                <div className="min-w-48 bg-white shadow-lg rounded-lg flex flex-col gap-4 p-4 text-gray-600">

                  <p
                    onClick={() => goTo("/my-profile")}
                    className="cursor-pointer hover:text-black"
                  >
                    My Profile
                  </p>

                  <p
                    onClick={() => goTo("/my-appointments")}
                    className="cursor-pointer hover:text-black"
                  >
                    My Appointments
                  </p>

                  <p
                    onClick={logout}
                    className="cursor-pointer hover:text-black"
                  >
                    Logout
                  </p>

                </div>
              </div>
            )}
          </div>
        )}

        {/* MOBILE / TABLET MENU ICON */}
        <img
          onClick={() => setShowMenu(true)}
          className="w-6 lg:hidden cursor-pointer"
          src={assets.menu_icon}
          alt="Menu"
        />
      </div>

      {/* MOBILE / TABLET MENU */}
      <div
        className={`fixed lg:hidden top-0 right-0 bottom-0 z-50 bg-white transition-all duration-300 overflow-hidden ${
          showMenu ? "w-full sm:w-80" : "w-0"
        }`}
      >

        {/* MENU HEADER */}
        <div className="flex items-center justify-between px-5 py-6 border-b">

          <img
            onClick={() => goTo("/")}
            className="w-36 cursor-pointer"
            src={assets.logo}
            alt="Logo"
          />

          <img
            onClick={() => setShowMenu(false)}
            className="w-7 cursor-pointer"
            src={assets.cross_icon}
            alt="Close"
          />
        </div>

        {/* MENU LINKS */}
        <ul className="flex flex-col gap-6 mt-8 px-6 text-base font-medium">

          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setShowMenu(false)}
              className="text-gray-700 hover:text-blue-600"
            >
              {link.name}
            </NavLink>
          ))}

          <div className="border-t pt-5 flex flex-col gap-5">

            {!token ? (
              <button
                onClick={() => goTo("/login")}
                className="bg-blue-500 text-white px-6 py-3 rounded-full w-full"
              >
                Login / Sign Up
              </button>
            ) : (
              <>
                <button
                  onClick={() => goTo("/my-profile")}
                  className="text-left hover:text-blue-600"
                >
                  My Profile
                </button>

                <button
                  onClick={() => goTo("/my-appointments")}
                  className="text-left hover:text-blue-600"
                >
                  My Appointments
                </button>

                <button
                  onClick={logout}
                  className="text-left text-red-500"
                >
                  Logout
                </button>
              </>
            )}

          </div>
        </ul>
      </div>

      {/* MOBILE MENU BACKDROP */}
      {showMenu && (
        <div
          onClick={() => setShowMenu(false)}
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
        />
      )}

    </nav>
  );
};

export default Navbar;