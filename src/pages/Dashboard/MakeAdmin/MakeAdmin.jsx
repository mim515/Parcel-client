"use client";
import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Search } from "lucide-react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

export default function MakeAdmin() {
  const axiosSecure = useAxiosSecure();
  const [email, setEmail] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [admins, setAdmins] = useState([]);

  // Load admins from localStorage
  useEffect(() => {
    const storedAdmins = localStorage.getItem("admins");
    if (storedAdmins) setAdmins(JSON.parse(storedAdmins));
  }, []);

  // ---------- SEARCH USERS ----------
  const handleSearch = async () => {
    if (!email) {
      toast.error("Please type a search keyword!");
      return;
    }

    setLoading(true);
    setResults([]);

    try {
      const res = await axiosSecure.get(`/users/search?keyword=${email}`);
      if (res.data.length > 0) setResults(res.data);
      else setResults("NO_DATA");
    } catch {
      setResults("NO_DATA");
    } finally {
      setLoading(false);
    }
  };

  // ---------- TOGGLE ROLE ----------
  const toggleRole = async (user) => {
    const newRole = user.role === "admin" ? "user" : "admin";

    const confirm = await Swal.fire({
      title: `Are you sure?`,
      text: `You are going to set ${user.name} as ${newRole}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, proceed",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await axiosSecure.patch(`/users/role/${user._id}`, {
        role: newRole,
      });

      if (res.data.modifiedCount > 0) {
        toast.success(`Updated to ${newRole}`);
        setResults((prev) =>
          prev.map((u) => (u._id === user._id ? { ...u, role: newRole } : u))
        );

        if (newRole === "admin") {
          const adminInfo = {
            name: user.name,
            email: user.email,
            date: new Date().toLocaleString("en-BD", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
          };

          // Add new admin to the list
          const updatedAdmins = [adminInfo, ...admins.filter(a => a.email !== user.email)];
          setAdmins(updatedAdmins);
          localStorage.setItem("admins", JSON.stringify(updatedAdmins));
        } else {
          // Remove from admin list if demoted
          const updatedAdmins = admins.filter((a) => a.email !== user.email);
          setAdmins(updatedAdmins);
          localStorage.setItem("admins", JSON.stringify(updatedAdmins));
        }
      }
    } catch {
      toast.error("Failed to update role");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-10 shadow-xl  bg-white">
      <h1 className="text-lg md:text-3xl font-extrabold text-secondary mb-6 text-center">Manage Users</h1>

      {/* Search Row */}
      <div className="flex gap-3 mb-6">
        <div className="relative w-full">
          <Search className="absolute left-3 top-3 text-accent/70" size={20} />
          <input
            type="text"
            placeholder="Search by email (partial allowed)..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-2 border-secondary pl-10 pr-3 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-black"
          />
        </div>

        <button
          onClick={handleSearch}
          className="px-6 py-3 bg-primary font-bold text-lg text-black transition duration-300 rounded-xl hover:bg-secondary hover:text-white"
        >
          Search
        </button>
      </div>

      {/* Results Table */}
      <div>
        {loading && <p className="text-center text-accent">Searching...</p>}

        {results === "NO_DATA" && (
          <p className="text-center text-red-500 font-semibold">No users found!</p>
        )}

        {Array.isArray(results) && results.length > 0 && (
          <div className="overflow-x-auto mt-4 rounded-lg shadow-lg">
            <table className="min-w-full border-collapse border ">
              <thead className="bg-primary text-black text-lg font-bold">
                <tr className="">
                  <th className="text-left px-4 py-3 font-semibold ">Name</th>
                  <th className="text-left px-4 py-3 font-semibold">Email</th>
                  <th className="text-left px-4 py-3 font-semibold">Role</th>
                  <th className="text-center px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>

              <tbody>
                {results.map((user) => (
                  <tr
                    key={user._id}
                    className="para"
                  >
                    <td className="px-4 py-3 capitalize">{user.name}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3 uppercase font-medium">{user.role}</td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => toggleRole(user)}
                        className={`px-4 py-2 text-white rounded-lg shadow font-medium transition ${
                          user.role === "admin"
                            ? "bg-red-600 hover:bg-red-700 hover:text-white"
                            : "bg-green-600 hover:bg-green-700 hover:text-white"
                        }`}
                      >
                        {user.role === "admin" ? "Make User" : "Make Admin"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* All Admins Table */}
      {admins.length > 0 && (
        <div className="overflow-x-auto mt-6 rounded-lg shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-secondary">Admins History</h2>
          <table className="min-w-full border-collapse border border-gray-300 text-left">
            <thead className="bg-primary text-black text-lg  ">
              <tr className="">
                <th className="py-4 pr-6 border-b border-gray-300">Name</th>
                <th className="border-b  pr-6 border-gray-300">Email</th>
                <th className=" border-b  pr-6 border-gray-300">Set Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {admins.map((admin, idx) => (
                <tr key={idx} className="bg-secondary ">
                  <td className="py-5 border-b border-gray-300">{admin.name}</td>
                  <td className="p-4 border-b border-gray-300">{admin.email}</td>
                  <td className="p-4 border-b border-gray-300">{admin.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
