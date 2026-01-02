"use client";
import { useQuery } from "@tanstack/react-query";
import UseAuth from '../../../hooks/UseAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { FaTruck, FaDollarSign, FaClipboardList } from "react-icons/fa";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Legend
} from "recharts";

export default function UserDashboard() {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  const { data: parcels = [], isLoading, error } = useQuery({
    queryKey: ["user-parcels", user?.email],
    enabled: !!user?.email,
    queryFn: async () => {
      const res = await axiosSecure.get(`/user/parcels?email=${user.email}`);
      return res.data;
    },
  });

  if (isLoading) return <p className="text-center py-10">Loading your dashboard...</p>;
  if (error) return <p className="text-center py-10 text-red-500">Error loading data.</p>;

  // Summary
  const totalParcels = parcels.length;
  const deliveredParcels = parcels.filter(p => p.delivery_status === "delivered").length;
  const completedParcels = parcels.filter(p => p.delivery_status === "complete").length;
  const totalPaid = parcels.reduce((sum, p) => sum + (p.payment_status === "paid" ? p.cost : 0), 0);
  const totalPending = parcels.reduce((sum, p) => sum + (p.payment_status !== "paid" ? p.cost : 0), 0);

  // Pie data for payment
  const paymentData = [
    { name: "Paid", value: totalPaid },
    { name: "Pending", value: totalPending }
  ];
  const COLORS = ["#FFD700", "#FF6B6B"];

  // Bar chart for parcel status
  const statusCounts = [
    { status: "Submitted", count: parcels.filter(p => p.delivery_status === "submitted").length },
    { status: "In Transit", count: parcels.filter(p => p.delivery_status === "in_transit").length },
    { status: "Delivered", count: deliveredParcels },
    { status: "Complete", count: completedParcels },
  ];

  return (
    <div className="p-8 space-y-8 text-secondary">
      <h1 className="text-3xl font-bold text-secondary mb-6">Welcome, {user?.displayName || user?.email}</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center hover:scale-105 transition">
          <FaClipboardList className="text-3xl mb-2 text-purple-600" />
          <p className="text-gray-500">Total Parcels</p>
          <p className="text-2xl font-bold">{totalParcels}</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center hover:scale-105 transition">
          <FaTruck className="text-3xl mb-2 text-green-600" />
          <p className="text-gray-500">Delivered</p>
          <p className="text-2xl font-bold">{deliveredParcels}</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center hover:scale-105 transition">
          <FaTruck className="text-3xl mb-2 text-blue-600" />
          <p className="text-gray-500">Completed</p>
          <p className="text-2xl font-bold">{completedParcels}</p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 flex flex-col items-center hover:scale-105 transition">
          <FaDollarSign className="text-3xl mb-2 text-yellow-600" />
          <p className="text-gray-500">Total Paid</p>
          <p className="text-2xl font-bold">৳ {totalPaid}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Payment Pie Chart */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Payment Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={paymentData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                label
              >
                {paymentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `৳ ${value}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Parcel Status Bar Chart */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Parcel Status</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={statusCounts}>
              <XAxis dataKey="status" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#6C63FF" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
