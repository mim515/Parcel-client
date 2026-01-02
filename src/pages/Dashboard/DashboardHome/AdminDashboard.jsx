"use client";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import UseAuth from "../../../hooks/UseAuth";

const STATUS_COLORS = {
  submitted: "#facc15",      // yellow
  rider_assigned: "#3b82f6", // blue
  in_transit: "#f97316",     // orange
  delivered: "#22c55e",      // green
};

export default function AdminDashboard() {
  const axiosSecure = useAxiosSecure();
  const {user} = UseAuth();

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/dashboard-summary");
      return res.data;
    },
  });

  if (isLoading)
    return (
      <p className="text-center py-20 text-lg font-semibold">
        Loading dashboard...
      </p>
    );

  if (error)
    return (
      <p className="text-center py-20 text-red-500">
        Failed to load dashboard
      </p>
    );

  const stats = data?.stats || {};
  const recentParcels = data?.recentParcels || [];

  // Prepare Pie chart data dynamically from parcel statuses
  const statusCounts = recentParcels.reduce((acc, parcel) => {
    const status = parcel.delivery_status || "submitted";
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  const parcelStatusData = Object.keys(STATUS_COLORS).map((status) => ({
    name: status.replace("_", " ").toUpperCase(),
    value: statusCounts[status] || 0,
  }));

  // Bar chart for Revenue vs Parcels
  const revenueData = [
    {
      name: "Revenue",
      amount: stats.totalRevenue || 0,
    },
    {
      name: "Parcels",
      amount: stats.totalParcels || 0,
    },
  ];

  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen text-secondary">
      <h1 className="text-3xl font-extrabold text-secondary">
        Admin Dashboard 🚚
      </h1>
      <h1 className="text-3xl font-bold text-secondary mb-6">Welcome, {user?.displayName || user?.email}</h1>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-5">
        <StatCard title="Total Parcels" value={stats.totalParcels} color="from-indigo-500 to-indigo-700" />
        <StatCard title="Delivered" value={stats.deliveredParcels} color="from-green-500 to-green-700" />
        <StatCard title="Pending Parcels" value={stats.pendingParcels} color="from-orange-400 to-orange-600" />
        <StatCard title="Users" value={stats.totalUsers} color="from-pink-500 to-pink-700" />
        <StatCard title="Riders" value={stats.totalRiders} color="from-sky-500 to-sky-700" />
        <StatCard title="Revenue" value={`৳ ${stats.totalRevenue}`} color="from-yellow-400 to-yellow-600" />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">
            Parcel Delivery Status
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={parcelStatusData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
              >
                {parcelStatusData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={STATUS_COLORS[Object.keys(STATUS_COLORS)[index]]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [`${value}`, `${name}`]} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">
            Revenue vs Parcels
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* RECENT PARCELS */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">
          Recent Parcels
        </h2>

        {recentParcels.length === 0 ? (
          <p className="text-gray-500">No parcels found</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table w-full">
              <thead>
                <tr className="text-secondary">
                  <th>Tracking</th>
                  <th>Sender</th>
                  <th>Receiver</th>
                  <th>Status</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                {recentParcels.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50">
                    <td className="font-semibold">{p.trackingId}</td>
                    <td>{p.senderName}</td>
                    <td>{p.receiverName}</td>
                    <td className="capitalize">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          p.delivery_status === "delivered"
                            ? "bg-green-100 text-green-700"
                            : p.delivery_status === "in_transit"
                            ? "bg-orange-100 text-orange-700"
                            : p.delivery_status === "rider_assigned"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {p.delivery_status.replace("_", " ")}
                      </span>
                    </td>
                    <td>৳ {p.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, color }) {
  return (
    <div
      className={`rounded-2xl p-5 shadow text-white bg-gradient-to-r ${color}`}
    >
      <p className="text-sm opacity-90">{title}</p>
      <h3 className="text-2xl font-extrabold mt-1">{value ?? 0}</h3>
    </div>
  );
}
