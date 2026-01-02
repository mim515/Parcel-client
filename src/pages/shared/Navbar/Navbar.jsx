import React, { useState } from "react";
import { Link, NavLink } from "react-router";
import ProFastLogo from "../ProFastLogo/ProFastLogo";
import UseAuth from "../../../hooks/UseAuth";

export default function Navbar() {
  const { user, logOut } = UseAuth();
  const [open, setOpen] = useState(false); // ✅ ONLY NEW THING

  const navLinkClass = ({ isActive }) =>
    isActive ? "bg-primary text-black font-bold" : "";

  const handleLogOut = () => {
    logOut().catch(console.log);
    setOpen(false);
  };

  const navItems = (
    <>
      <li className=" mr-2">
        <NavLink onClick={() => setOpen(false)} className={navLinkClass} to="/">
          Home
        </NavLink>
      </li>
      <li className=" mr-2">
        <NavLink
          onClick={() => setOpen(false)}
          className={navLinkClass}
          to="/sendParcel"
        >
          Send A Parcel
        </NavLink>
      </li>
      <li className=" mr-2">
        <NavLink
          onClick={() => setOpen(false)}
          className={navLinkClass}
          to="/coverage"
        >
          Coverage
        </NavLink>
        
      </li>
      <li>
        <NavLink
          onClick={() => setOpen(false)}
          className={navLinkClass}
          to="/aboutRider"
        >
          About Rider
        </NavLink>
      </li>

      {user && (
        <li className=" mr-2">
          <NavLink
            onClick={() => setOpen(false)}
            className={navLinkClass}
            to="/dashboard"
          >
            Dashboard
          </NavLink>
        </li>
      )}

      <li className=" mr-2">
        <NavLink
          onClick={() => setOpen(false)}
          className={navLinkClass}
          to="/trackParcel"
        >
          Track Parcel
        </NavLink>
      </li>
      <li className=" mr-2">
        <NavLink
          onClick={() => setOpen(false)}
          className={navLinkClass}
          to="/beRider"
        >
          Be a Rider
        </NavLink>
      </li>
      <li className=" mr-2">
        <NavLink
          onClick={() => setOpen(false)}
          className={navLinkClass}
          to="/aboutUs"
        >
          About Us
        </NavLink>
      </li>

      <div className="block lg:hidden mt-4">
        {user ? (
          <button
            onClick={handleLogOut}
            className="btn btn-primary w-full text-black"
          >
            Log Out
          </button>
        ) : (
          <>
            <Link
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full mb-2 text-black"
              to="/login"
            >
              Login
            </Link>
            <Link
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full text-black"
              to="/register"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </>
  );

  return (
    <div className="sticky top-0 z-50 bg-secondary/90 text-white backdrop-blur-xl shadow-md ">
      <div className="section-container">
        <div className="p-1 py-4 mb-5 flex justify-between items-center">
          {/* LEFT SIDE */}
          <div className="flex justify-between items-center">
            <div className="flex items-center">
            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setOpen(true)}
              className="btn btn-ghost lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="#03373D"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </button>

            <ProFastLogo className="!text-white" />
          </div>
          <div className="block lg:hidden">
            {user ? (
              <>
                <div className="relative">
                  <img
                    src={user?.photoURL}
                    className="h-12 w-12 rounded-full ring-4 ring-green-200 object-cover"
                  />
                  <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-600 rounded-full ring-2 ring-white"></span>
                </div>
              </>
            ) : (
              <>
                ""
              </>
            )}
          </div>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex">
            <ul className="menu menu-horizontal px-1">{navItems}</ul>
          </div>

          {/* DESKTOP AUTH */}
          <div className="hidden lg:flex items-center gap-4">
            {user ? (
              <>
                <div className="relative">
                  <img
                    src={user?.photoURL}
                    className="h-12 w-12 rounded-full ring-4 ring-green-200 object-cover"
                  />
                  <span className="absolute bottom-0 right-0 h-3 w-3 bg-green-600 rounded-full ring-2 ring-white"></span>
                </div>
                <button
                  onClick={handleLogOut}
                  className="btn btn-primary text-black"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link className="btn btn-primary text-black" to="/login">
                  Login
                </Link>
                <Link className="btn btn-primary text-black" to="/register">
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 🔥 SLIDING MOBILE MENU */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white z-9999 shadow-lg transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <ProFastLogo className="!text-white" />
          <button onClick={() => setOpen(false)} className="text-xl text-secondary">
            ✕
          </button>
        </div>

        <ul className="menu bg-white p-4">{navItems}</ul>
      </div>

      {/* BACKDROP */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
        />
      )}
    </div>
  );
}
