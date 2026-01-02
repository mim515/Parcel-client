import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { toast } from "react-hot-toast";
import Swal from "sweetalert2";

/* Click-to-expand table cell */
function ClickExpandCell({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        setOpen(!open);
      }}
      className={`cursor-pointer transition-all duration-200 text-sm
        ${
          open
            ? "whitespace-normal break-words"
            : "truncate max-w-[120px] md:max-w-[160px]"
        }`}
      title={open ? "Click to collapse" : "Click to expand"}
    >
      {children || "—"}
    </div>
  );
}

export default function AssignRider() {
  const axiosSecure = useAxiosSecure();
  const [assigningParcel, setAssigningParcel] = useState(null);
  const [selectedRider, setSelectedRider] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const queryClient = useQueryClient();

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleString("en-BD", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Fetch parcels
  const {
    data: parcels = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["eligible-parcels"],
    queryFn: async () => {
      const res = await axiosSecure.get("/parcels");
      return res.data.filter(
        (p) =>
          p.payment_status?.toLowerCase() === "paid" &&
          p.delivery_status?.toLowerCase() === "submitted"
      );
    },
  });

  // Fetch riders
  const {
    data: riders = [],
    refetch: refetchRiders,
    isLoading: ridersLoading,
  } = useQuery({
    queryKey: ["riders-by-region", assigningParcel?.senderRegion],
    queryFn: async () => {
      if (!assigningParcel?.senderRegion) return [];
      const res = await axiosSecure.get(
        `/riders/by-region?region=${assigningParcel.senderRegion}&status=approved`
      );
      return res.data;
    },
    enabled: !!assigningParcel,
  });

  const handleOpenModal = (parcel) => {
    setAssigningParcel(parcel);
    setSelectedRider(null);
    setShowModal(true);
    refetchRiders();
  };

  const handleAssignRider = async () => {
    if (!selectedRider || !assigningParcel) {
      toast.error("Please select a rider!");
      return;
    }

    try {
      await axiosSecure.patch(`/parcels/assign-rider/${assigningParcel._id}`, {
        riderId: selectedRider._id,
      });

      await axiosSecure.patch(`/riders/work-status/${selectedRider._id}`, {
        work_status: "in-delivery",
      });

      const updatedParcels = parcels.filter(
        (p) => p._id !== assigningParcel._id
      );

      Swal.fire({
        icon: "success",
        title: "Rider Assigned!",
        text: `Rider ${selectedRider.name} has been assigned to parcel ${assigningParcel._id}`,
        confirmButtonText: "Close",
      });

      setAssigningParcel(null);
      setSelectedRider(null);
      setShowModal(false);

      queryClient.setQueryData(["eligible-parcels"], updatedParcels);
    } catch (err) {
      toast.error("Failed to assign rider");
    }
  };

  if (isLoading) return <p className="text-center py-10">Loading parcels...</p>;
  if (error)
    return (
      <p className="text-center py-10 text-red-500">Error loading parcels.</p>
    );

  return (
    <div className="p-10">
      <h1 className="text-lg md:text-3xl font-extrabold text-secondary mb-6">
        Assign Rider to Parcels ({parcels.length})
      </h1>

      <div className="overflow-x-auto">
        <table className="table w-full border bg-white table-fixed">
          <thead className="bg-primary text-black">
            <tr>
              <th>Tracking ID</th>
              <th>Title</th>
              <th>Weight</th>
              <th>Sender</th>
              <th>Receiver</th>
              <th>Cost</th>
              <th>Sender Region</th>
              <th>Receiver Region</th>
              <th>Created At</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {parcels.map((parcel) => (
              <tr key={parcel._id} className="hover para">
                <td className="font-semibold">
                  <ClickExpandCell>{parcel._id}</ClickExpandCell>
                </td>

                <td>
                  <ClickExpandCell>{parcel.title}</ClickExpandCell>
                </td>

                <td>{parcel.weight}</td>

                <td>
                  <ClickExpandCell>
                    {parcel.senderName} {parcel.senderContact}
                  </ClickExpandCell>
                </td>

                <td>
                  <ClickExpandCell>
                    {parcel.receiverName} {parcel.receiverContact}
                  </ClickExpandCell>
                </td>

                <td>{parcel.cost}</td>

                <td className="capitalize">
                  <ClickExpandCell>{parcel.senderRegion}</ClickExpandCell>
                </td>

                <td className="capitalize">
                  <ClickExpandCell>{parcel.receiverRegion}</ClickExpandCell>
                </td>

                <td>
                  <ClickExpandCell>
                    {formatDate(parcel.creation_date)}
                  </ClickExpandCell>
                </td>

                <td>
                  <button
                    className="btn btn-primary text-black w-full"
                    onClick={() => handleOpenModal(parcel)}
                  >
                    Assign Rider
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL (UNCHANGED) */}
      {showModal && assigningParcel && (
        <div className="fixed inset-0 bg-black/85 flex justify-center items-center z-50">
          <div className="bg-white text-secondary w-11/12 md:w-3/4 p-6 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">
              Assign Rider for Parcel {assigningParcel._id}
            </h2>

            {ridersLoading ? (
              <p className="text-center">Loading riders...</p>
            ) : (
              <div className="overflow-x-auto max-h-80">
                <table className="min-w-full">
                  <thead className="bg-primary text-black">
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Region</th>
                      <th>Assigned</th>
                      <th>Select</th>
                    </tr>
                  </thead>
                  <tbody>
                    {riders.map((rider) => (
                      <tr key={rider._id}>
                        <td>{rider.name}</td>
                        <td>{rider.email}</td>
                        <td>{rider.phone}</td>
                        <td className="capitalize">{rider.region}</td>
                        <td className="text-center">
                          {rider.assignedParcelCount || 0}
                        </td>
                        <td className="text-center">
                          <input
                            type="radio"
                            checked={selectedRider?._id === rider._id}
                            onChange={() => setSelectedRider(rider)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex justify-end gap-3 mt-4">
              <button
                className="px-4 py-2 border-2 border-secondary font-extrabold"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-primary font-extrabold"
                onClick={handleAssignRider}
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
