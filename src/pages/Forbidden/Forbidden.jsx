// components/Forbidden.jsx
import React from "react";
import { Link } from "react-router";
import { Lock } from "lucide-react";

export default function Forbidden() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-200 via-red-300 to-red-400 text-gray-900 p-6">
      
      <div className="text-accent dark:bg-gray-900 shadow-xl rounded-3xl p-12 text-center max-w-md w-full">
        <Lock className="mx-auto mb-6 text-red-600 w-16 h-16 animate-pulse" />
        <h1 className="text-5xl font-bold mb-4 text-red-600">403</h1>
        <h2 className="text-2xl font-semibold mb-4">Access Forbidden</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Sorry, you don’t have permission to view this page. Only authorized users can access this section of the Parcel Delivery System.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-primary text-black font-semibold rounded-lg shadow-md transition"
        >
          Go Back Home
        </Link>
      </div>

      <p className="mt-6 text-sm text-black dark:text-red-600">
        Parcel Delivery App © {new Date().getFullYear()}
      </p>
    </div>
  );
}
