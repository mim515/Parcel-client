import React, { useState } from "react";
import Swal from "sweetalert2";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

/* CLICK TO EXPAND CELL — UI ONLY */
function ClickCell({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onClick={() => setOpen(!open)}
      title="Click to expand"
      className={`cursor-pointer text-sm transition-all duration-200
        ${open
          ? "whitespace-normal break-words"
          : "truncate whitespace-nowrap"
        }`}
    >
      {children || "—"}
    </div>
  );
}

export default function InactiveRiders() {
  const axiosSecure = useAxiosSecure();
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

  // Fetch inactive riders
  const { data: riders = [], isLoading, error } = useQuery({
    queryKey: ["inactive-riders"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders/inactive");
      return res.data;
    },
  });

  // Activate Rider Mutation
  const activateMutation = useMutation({
    mutationFn: async (id) => {
      const res = await axiosSecure.patch(`/riders/accept/${id}`);
      return res.data;
    },
    onSuccess: () => {
      Swal.fire({
        icon: "success",
        title: "Rider Activated",
        text: "The rider has been successfully activated!",
        timer: 2000,
        showConfirmButton: false,
      });
      queryClient.invalidateQueries(["inactive-riders"]);
    },
    onError: () => {
      Swal.fire({
        icon: "error",
        title: "Activation Failed",
        text: "Something went wrong while activating the rider.",
      });
    },
  });

  // View rider details
  const handleView = (rider) => {
    Swal.fire({
      title: `<strong>${rider.name}</strong>`,
      html: `
        <img src="${rider.photoURL || rider.image || "/default.png"}" 
             class="w-32 h-32 rounded-full object-cover mx-auto mb-4 border shadow"/>
        <p><strong>Email:</strong> ${rider.email}</p>
        <p><strong>Phone:</strong> ${rider.phone}</p>
        <p><strong>National ID:</strong> ${rider.nationalId}</p>
        <p><strong>Region:</strong> ${rider.region}</p>
        <p><strong>District:</strong> ${rider.district}</p>
        <p><strong>Bike Brand:</strong> ${rider.bikeBrand}</p>
        <p><strong>Bike Reg No:</strong> ${rider.bikeRegNumber}</p>
        <p><strong>Status:</strong> ${rider.status}</p>
        <p><strong>Applied On:</strong> ${formatDate(rider.createdAt)}</p>
        <p><strong>Approved On:</strong> ${formatDate(rider.approvedAt)}</p>
      `,
      showCloseButton: true,
      confirmButtonText: "Close",
      width: 450,
      background: "#1f2937",
      color: "#fff",
    });
  };

  if (isLoading)
    return <p className="text-center py-10">Loading inactive riders...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 py-10">
        Error loading riders.
      </p>
    );

  return (
    <div className="p-10">
      <h1 className="text-lg md:text-3xl font-extrabold text-secondary mb-6">
        Inactive Riders ({riders.length})
      </h1>

      <div className="overflow-x-auto bg-white shadow-lg">
        <table className="table w-full table-fixed">
          <thead className="bg-primary text-black text-lg">
            <tr>
              <th className="w-[140px] md:w-[50px]">Name</th>
              <th className="w-[180px] md:w-[50px]">Email</th>
              <th className="w-[140px] md:w-[50px]">Phone</th>
              <th className="w-[120px] md:w-[60px]">Region</th>
              <th className="w-[120px] md:w-[60px]">District</th>
              <th className="w-[140px] md:w-[100px]">Bike Brand</th>
              <th className="w-[160px] md:w-[80px]">Bike Reg.</th>
              <th className="w-[180px] md:w-[100px]">Applied On</th>
              <th className="w-[180px] md:w-[120px]">Approved On</th>
              <th className="w-[100px] md:w-[50px]">Role</th>
              <th className="w-[140px] md:w-[100px]">Actions</th>
            </tr>
          </thead>

          <tbody>
            {riders.map((rider) => (
              <tr key={rider._id} className="hover para">
                <td><ClickCell>{rider.name}</ClickCell></td>
                <td><ClickCell>{rider.email}</ClickCell></td>
                <td><ClickCell>{rider.phone}</ClickCell></td>
                <td><ClickCell>{rider.region}</ClickCell></td>
                <td><ClickCell>{rider.district}</ClickCell></td>
                <td><ClickCell>{rider.bikeBrand}</ClickCell></td>
                <td><ClickCell>{rider.bikeRegNumber}</ClickCell></td>
                <td><ClickCell>{formatDate(rider.createdAt)}</ClickCell></td>
                <td><ClickCell>{formatDate(rider.approvedAt)}</ClickCell></td>
                <td><ClickCell>{rider.role}</ClickCell></td>

                <td className="space-y-1">
                  <button
                    className="btn btn-xs btn-info text-accent w-full"
                    onClick={() => handleView(rider)}
                  >
                    View
                  </button>
                  <button
                    className="btn btn-xs btn-success text-accent w-full"
                    onClick={() => activateMutation.mutate(rider._id)}
                  >
                    Activate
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
