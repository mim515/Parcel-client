import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import Swal from "sweetalert2"; // SweetAlert2

import useAxiosSecure from "../../../hooks/useAxiosSecure";
import UseAuth from "../../../hooks/UseAuth";

export default function PendingDeliveries() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user } = UseAuth();

  // Fetch pending deliveries
  const { data: parcels = [], isLoading } = useQuery({
    queryKey: ["pendingDeliveries", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/parcels/pending-for-rider?email=${user.email}`
      );
      return res.data;
    },
    enabled: !!user?.email,
  });

  // Mutation to update status
  const updateStatusMutation = useMutation({
    mutationFn: async ({ parcelId, status }) => {
      const res = await axiosSecure.patch(
        `/parcels/update-status/${parcelId}`,
        { status }
      );
      return res.data;
    },

    onSuccess: () => {
      Swal.fire({
        title: "Success!",
        text: "Status updated successfully.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
      queryClient.invalidateQueries(["pendingDeliveries"]);
    },

    onError: (error) => {
      Swal.fire({
        title: "Error!",
        text: error?.response?.data?.error || "Something went wrong.",
        icon: "error",
      });
    },
  });

  // -------------------------
  // Confirmation + Update
  // -------------------------

  const handlePickedUp = (parcelId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Confirm that you picked up this parcel.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Picked Up",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        updateStatusMutation.mutate({ parcelId, status: "in_transit" });
      }
    });
  };

  const handleDelivered = (parcelId) => {
    Swal.fire({
      title: "Confirm Delivery",
      text: "Are you sure this parcel is delivered?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Delivered",
      cancelButtonText: "No",
    }).then((result) => {
      if (result.isConfirmed) {
        updateStatusMutation.mutate({ parcelId, status: "delivered" });
      }
    });
  };

  if (isLoading) return <p>Loading parcels...</p>;

  return (
    <div className="p-10">
      <h2 className="text-lg md:text-3xl font-extrabold text-secondary mb-7">
        Pending Deliveries ({parcels.length})
      </h2>

      {parcels.length === 0 ? (
        <p className="text-black font-bold text-lg">No pending deliveries found.</p>
      ) : (
        <div className="overflow-x-auto">
          <div className="bg-base-100 ">
            <table className="table w-full ">
              <thead className="bg-primary text-black font-bold text-lg">
                <tr>
                  <th>Title</th>
                  <th>Receiver</th>
                  <th>Cost</th>
                  <th>Status</th>
                  <th>Assigned At</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {parcels.map((parcel) => (
                  <tr key={parcel._id} className="hover para">
                    <td>{parcel.title}</td>

                    <td>
                      {parcel.receiverName} <br />
                      <span>{parcel.receiverContact}</span>
                    </td>

                    <td>{parcel.cost}৳</td>

                    <td className="capitalize">{parcel.delivery_status}</td>

                    <td>{new Date(parcel.assignedAt).toLocaleString("en-GB")}</td>

                    <td>
                      {parcel.delivery_status === "rider_assigned" && (
                        <button
                          className="btn btn-sm btn-warning mr-2"
                          onClick={() => handlePickedUp(parcel._id)}
                        >
                          Mark Picked Up
                        </button>
                      )}

                      {parcel.delivery_status === "in_transit" && (
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleDelivered(parcel._id)}
                        >
                          Mark Delivered
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>
      )}
    </div>
  );
}
