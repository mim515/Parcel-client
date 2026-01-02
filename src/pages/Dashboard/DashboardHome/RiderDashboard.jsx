"use client";
import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import UseAuth from "../../../hooks/UseAuth";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

export default function RiderDashboard() {
  const { user } = UseAuth();
  const riderEmail = user?.email;
  const axiosSecure = useAxiosSecure();

  const [timeframe, setTimeframe] = useState("today");

  // Fetch dashboard data
  const { data = {}, isLoading, error } = useQuery({
    queryKey: ["rider-dashboard-full", riderEmail],
    enabled: !!riderEmail,
    queryFn: async () => {
      const res = await axiosSecure.get(`/rider/dashboard-full?email=${riderEmail}`);
      return res.data || {
        parcels: [],
        completedDeliveries: [],
        stats: {},
        earningsSummary: {},
      };
    },
  });

  const parcels = data.parcels || [];
  const completedDeliveries = data.completedDeliveries || [];
  const stats = data.stats || {};
  const earningsSummary = data.earningsSummary || {};

  // Pie chart data for delivery status
  const deliveryStatusData = useMemo(() => {
    const counts = parcels.reduce((acc, p) => {
      acc[p.delivery_status] = (acc[p.delivery_status] || 0) + 1;
      return acc;
    }, {});
    return Object.keys(counts).map((key) => ({
      name: key.replace("_", " "),
      value: counts[key],
    }));
  }, [parcels]);

  if (isLoading) return <p className="text-center py-10">Loading dashboard...</p>;
  if (error) return <p className="text-center py-10 text-red-500">Failed to load dashboard.</p>;

  return (
    <div className="p-6 md:p-10 space-y-10 text-secondary">
      <h1 className="text-3xl font-bold text-secondary">Rider Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-primary text-black rounded-2xl shadow p-6 flex flex-col items-center">
          <p className="text-black">Total Parcels</p>
          <p className="text-3xl font-bold">{stats.totalParcels || 0}</p>
        </div>
        <div className="bg-green-500 text-white rounded-2xl shadow p-6 flex flex-col items-center">
          <p className="text-gray-200">Delivered</p>
          <p className="text-3xl font-bold">{stats.delivered || 0}</p>
        </div>
        <div className="bg-blue-500 text-white rounded-2xl shadow p-6 flex flex-col items-center">
          <p className="text-gray-200">Completed</p>
          <p className="text-3xl font-bold">{stats.completed || 0}</p>
        </div>
        <div className="bg-yellow-500 text-white rounded-2xl shadow p-6 flex flex-col items-center">
          <p className="text-gray-200">Pending Approval</p>
          <p className="text-3xl font-bold">{stats.pendingApproval || 0}</p>
        </div>
      </div>

      {/* Total Earnings */}
      <div className="bg-white rounded-2xl shadow p-6 text-secondary flex flex-col items-center">
        <h2 className="text-xl font-semibold mb-2">Total Earnings (Admin Approved)</h2>
        <p className="text-3xl font-bold text-purple-700">
          ৳ {stats.totalEarnings?.toFixed(2) || 0}
        </p>
      </div>

      {/* Delivery Status Pie Chart */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Parcel Delivery Status</h2>
        {deliveryStatusData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deliveryStatusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {deliveryStatusData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={["#0088FE", "#00C49F", "#FFBB28", "#FF8042"][index % 4]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-center py-10 text-gray-500">No parcels yet</p>
        )}
      </div>

      {/* Earnings Bar Chart */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">
          Earnings Breakdown
        </h2>
        <div className="flex gap-4 justify-center mb-4">
          {["today", "week", "month", "year"].map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-5 py-2 rounded-full font-semibold transition ${
                timeframe === tf
                  ? "bg-primary text-black shadow-lg"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {tf.charAt(0).toUpperCase() + tf.slice(1)}
            </button>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={[{ name: "Earnings", value: earningsSummary[timeframe] || 0 }]} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => `৳ ${value}`} />
            <Legend />
            <Bar dataKey="value" fill="#CAEB66" radius={[10, 10, 0, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
