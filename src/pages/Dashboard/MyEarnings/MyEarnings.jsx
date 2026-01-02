"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import UseAuth from "../../../hooks/UseAuth";

export default function MyEarnings() {
  const { user } = UseAuth();
  const riderEmail = user?.email;
  const axiosSecure = useAxiosSecure();

  const [timeframe, setTimeframe] = useState("today");

  const { data = {}, isLoading } = useQuery({
    queryKey: ["rider-earnings", riderEmail],
    enabled: !!riderEmail,
    queryFn: async () => {
      const res = await axiosSecure.get(`/rider/earnings?email=${riderEmail}`);
      return res.data;
    },
  });

  if (isLoading)
    return <p className="text-center py-10 text-lg">Loading earnings...</p>;

  const chartData = [{ name: "Earnings", value: data.breakdown?.[timeframe] ?? 0 }];

  return (
    <div className="p-6 md:p-10 space-y-8">
      <h1 className="text-3xl font-bold text-secondary">My Earnings Dashboard</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
          <p className="text-gray-500">Total Earnings</p>
          <p className="text-2xl md:text-3xl font-bold text-purple-700">
            ৳ {data.totalEarning?.toFixed(2) ?? 0}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
          <p className="text-gray-500">Cashed Out</p>
          <p className="text-2xl md:text-3xl font-bold text-green-600">
            ৳ {data.cashedOut?.toFixed(2) ?? 0}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
          <p className="text-gray-500">Pending</p>
          <p className="text-2xl md:text-3xl font-bold text-yellow-600">
            ৳ {data.pending?.toFixed(2) ?? 0}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center">
          <p className="text-gray-500">Current Period</p>
          <p className="text-2xl md:text-3xl font-bold text-blue-600">
            ৳ {data.breakdown?.[timeframe]?.toFixed(2) ?? 0}
          </p>
        </div>
      </div>

      {/* Timeframe Selector */}
      <div className="flex gap-4 justify-center">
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

      {/* Chart */}
      <div className="bg-white rounded-2xl shadow p-6 text-secondary">
        <h2 className="text-xl md:text-2xl font-semibold mb-4 text-gray-700">
          {timeframe.charAt(0).toUpperCase() + timeframe.slice(1)} Earnings
        </h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => `৳ ${value}`} />
            <Legend />
            <Bar dataKey="value" fill="#CAEB66" radius={[10, 10, 0, 0]} animationDuration={1000} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Breakdown */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-700">Breakdown</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["today", "week", "month", "year"].map((tf, i) => (
            <div
              key={i}
              className={`${
                tf === "today"
                  ? "bg-red-100"
                  : tf === "week"
                  ? "bg-green-100"
                  : tf === "month"
                  ? "bg-yellow-100"
                  : "bg-primary/40"
              } rounded-lg p-4 text-center`}
            >
              <p className="text-gray-600">{tf.charAt(0).toUpperCase() + tf.slice(1)}</p>
              <p
                className={`text-xl font-bold ${
                  tf === "today"
                    ? "text-purple-700"
                    : tf === "week"
                    ? "text-green-600"
                    : tf === "month"
                    ? "text-yellow-600"
                    : "text-blue-600"
                }`}
              >
                ৳ {data.breakdown?.[tf]?.toFixed(2) ?? 0}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
