"use client";
import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

export default function ApproveRiderPayments() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  // Fetch delivered parcels
  const { data: parcels = [], isLoading } = useQuery({
    queryKey: ["admin-delivered-parcels"],
    queryFn: async () => {
      const res = await axiosSecure.get("/admin/delivered-parcels");
      return res.data;
    },
  });

  // Approve payment mutation
  const approveMutation = useMutation({
    mutationFn: async (id) => {
      return axiosSecure.patch(`/admin/approve-rider-payment/${id}`);
    },
    onSuccess: (res) => {
      Swal.fire({
        icon: "success",
        title: "Payment Approved",
        text: `Rider earned ৳ ${res.data.earning.toFixed(2)}`,
        timer: 2000,
        showConfirmButton: false,
      });
      queryClient.invalidateQueries(["admin-delivered-parcels"]);
    },
  });

  const handleApprove = (parcel) => {
    Swal.fire({
      title: "Approve Rider Payment?",
      html: `
        <b>Rider:</b> ${parcel.assigned_rider.name}<br/>
        <b>Email:</b> ${parcel.assigned_rider.email}<br/>
        <b>Cost:</b> ৳ ${parcel.cost}
      `,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Approve",
    }).then((result) => {
      if (result.isConfirmed) {
        approveMutation.mutate(parcel._id);
      }
    });
  };

  if (isLoading)
    return <p className="text-center py-10">Loading delivered parcels...</p>;

  if (parcels.length === 0)
    return <p className="text-center py-10">No pending rider payments</p>;

  return (
    <div className="p-10 text-secondary">
      <h1 className="text-3xl font-bold mb-6">
        Delivered Parcels – Rider Approval
      </h1>

      <div className="overflow-x-auto rounded-xl shadow">
        <table className="table w-full bg-white">
          <thead className="bg-primary text-black">
            <tr>
              <th>Tracking ID</th>
              <th>Rider</th>
              <th>Phone</th>
              <th>Region</th>
              <th>Cost (৳)</th>
              <th>Delivered At</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {parcels.map((parcel) => (
              <tr key={parcel._id} className="hover">
                <td>{parcel.trackingId}</td>
                <td>
                  {parcel.assigned_rider?.name}
                  <br />
                  <small>{parcel.assigned_rider?.email}</small>
                </td>
                <td>{parcel.assigned_rider?.phone}</td>
                <td>{parcel.assigned_rider?.district}</td>
                <td>{parcel.cost}</td>
                <td>
                  {new Date(
                    parcel.updatedAt?.$date || parcel.updatedAt
                  ).toLocaleString("en-BD")}
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-success"
                    onClick={() => handleApprove(parcel)}
                    disabled={approveMutation.isPending}
                  >
                    Approve & Pay
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
