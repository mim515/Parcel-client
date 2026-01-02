import React, { useState } from "react";
import Swal from "sweetalert2";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { Link } from "react-router";
import UseAuth from "../../../hooks/UseAuth";

/* Click-to-expand cell helper */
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

export default function PendingRiders() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user } = UseAuth();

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

  // Load Pending Riders
  const {
    data: riders = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["pending-riders"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders/pending");
      return res.data;
    },
  });

  // Accept Rider
  const acceptMutation = useMutation({
    mutationFn: (id) => axiosSecure.patch(`/riders/accept/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["pending-riders"]);
      Swal.fire("Accepted!", "The rider has been approved.", "success");
    },
  });

  // Delete Rider
  const deleteMutation = useMutation({
    mutationFn: (id) => axiosSecure.delete(`/riders/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["pending-riders"]);
      Swal.fire("Deleted!", "The rider application has been removed.", "success");
    },
  });

  const handleView = (rider) => {
    Swal.fire({
      title: `<strong>${rider.name}</strong>`,
      html: `
        <img src="${rider.photoURL || rider.image || "/default.png"}"
          class="w-32 h-32 rounded-full object-cover mx-auto mb-4 border shadow"/>
        <p><strong>Name:</strong> ${rider.name}</p>
        <p><strong>Email:</strong> ${rider.email}</p>
        <p><strong>Phone:</strong> ${rider.phone}</p>
        <p><strong>National ID:</strong> ${rider.nationalId}</p>
        <p><strong>Region:</strong> ${rider.region}</p>
        <p><strong>District:</strong> ${rider.district}</p>
        <p><strong>Bike Brand:</strong> ${rider.bikeBrand}</p>
        <p><strong>Bike Reg No:</strong> ${rider.bikeRegNumber}</p>
        <p><strong>Status:</strong> ${rider.status}</p>
        <p><strong>Applied On:</strong> ${formatDate(rider.createdAt)}</p>
      `,
      showCloseButton: true,
      confirmButtonText: "Close",
      width: 450,
    });
  };

  const handleAccept = (id) => {
    Swal.fire({
      title: "Approve Rider?",
      text: "This rider will be accepted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Accept",
    }).then((result) => {
      if (result.isConfirmed) acceptMutation.mutate(id);
    });
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Delete Application?",
      text: "You cannot undo this action!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#555",
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) deleteMutation.mutate(id);
    });
  };

  if (isLoading) return <p className="text-center py-10">Loading...</p>;
  if (error)
    return (
      <p className="text-red-500 text-center py-10">
        Error loading riders.
      </p>
    );

  return (
    <div className="p-10">
      <h1 className="text-lg md:text-3xl font-extrabold text-secondary mb-6 flex items-center gap-3">
        Pending Riders ({riders.length})

        <button onClick={refetch} className="btn bg-primary text-black">
          Refresh
        </button>
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg">
        <table className="table w-full table-fixed">
          <thead className="bg-primary text-black text-lg">
            <tr>
              <th>No.</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Region</th>
              <th>District</th>
              <th>Apply On</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {riders.map((rider, index) => (
              <tr key={rider._id} className="hover para">
                <td>{index + 1}</td>

                <td className="font-semibold">
                  <ClickExpandCell>{rider.name}</ClickExpandCell>
                </td>

                <td>
                  <ClickExpandCell>{rider.email}</ClickExpandCell>
                </td>

                <td>
                  <ClickExpandCell>{rider.phone}</ClickExpandCell>
                </td>

                <td className="capitalize">
                  <ClickExpandCell>{rider.region}</ClickExpandCell>
                </td>

                <td className="capitalize">
                  <ClickExpandCell>{rider.district}</ClickExpandCell>
                </td>

                <td>
                  <ClickExpandCell>
                    {formatDate(rider.createdAt)}
                  </ClickExpandCell>
                </td>

                <td>
                  <ClickExpandCell>{rider.role}</ClickExpandCell>
                </td>

                <td className="space-y-1">
                  <button
                    className="btn btn-xs btn-info text-accent w-full"
                    onClick={() => handleView(rider)}
                  >
                    View
                  </button>

                  <button
                    className="btn btn-xs btn-success text-accent w-full"
                    onClick={() => handleAccept(rider._id)}
                  >
                    Accept
                  </button>

                  <button
                    className="btn btn-xs btn-error text-accent w-full"
                    onClick={() => handleDelete(rider._id)}
                  >
                    Delete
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
