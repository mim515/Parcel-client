import React from "react";
import { Outlet } from "react-router";
import authImg from "../assets/authImage.png";
import ProFastLogo from "../pages/shared/ProFastLogo/ProFastLogo";

export default function AuthLayout() {
  return (
    <div className=" mx-auto flex flex-col h-screen">

      {/* Top Logo */}
      <div className="p-5">
        <ProFastLogo className="!text-white" />
      </div>

      {/* Middle Content */}
      <div className="flex  flex-col md:flex-row justify-center items-center overflow-hidden">

        {/* Form / Page Content */}
        <div className="w-full h-[775px] bg-base-100  md:w-1/2 flex justify-center p-4">
          <Outlet />
        </div>

        {/* Image */}
        <div className="w-full h-[775px]  bg-[#FAFDF0] md:w-1/2 flex justify-center p-4">
          <img
            src={authImg}
            className="max-w-full max-h-[80vh] rounded-lg object-contain"
          />
        </div>

      </div>
    </div>
  );
}
