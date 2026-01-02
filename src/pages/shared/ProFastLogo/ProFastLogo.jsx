import React from "react";
import logo from "../../../assets/logo.png";
import { Link } from "react-router";

export default function ProFastLogo({ className = "" }) {
  return (
    <Link to="/">
      <div className="flex items-end z-5">
        <img className="mb-2" src={logo} alt="profast logo" />
        <p className={`text-3xl -ml-2 font-extrabold text-black ${className}`}>
          ProFast
        </p>
      </div>
    </Link>
  );
}
