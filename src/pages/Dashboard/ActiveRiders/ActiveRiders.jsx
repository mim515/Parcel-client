import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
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
      title={open ? "Click to collapse" : "Click to expand"}
      className={`cursor-pointer transition-all duration-200 text-sm px-1 py-1 ${
        open
          ? "whitespace-normal break-words max-w-full"
          : "truncate overflow-hidden"
      }`}
    >
      {children}
    </div>
  );
}

export default function ActiveRiders() {
  const axiosSecure = useAxiosSecure();
  const { user } = UseAuth();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredRiders, setFilteredRiders] = useState([]);

  const formatDate = (date) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleString("en-BD", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const { data: riders = [], isLoading, error } = useQuery({
    queryKey: ["approved-riders"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders/approved");
      return res.data;
    },
  });

  useEffect(() => {
    setFilteredRiders(riders);
  }, [riders]);

  const deactivateMutation = useMutation({
    mutationFn: (id) => axiosSecure.patch(`/riders/deactivate/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["approved-riders"]);
      Swal.fire({
        icon: "success",
        title: "Rider Deactivated",
        text: "The rider has been successfully deactivated.",
        confirmButtonColor: "#16a34a",
      });
    },
  });

  const handleDeactivate = (id) => {
    Swal.fire({
      title: "Deactivate Rider?",
      text: "This rider will be deactivated.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#16a34a",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, deactivate",
    }).then((result) => {
      if (result.isConfirmed) {
        deactivateMutation.mutate(id);
      }
    });
  };

  const handleView = (rider) => {
    Swal.fire({
      title: `<strong>${rider.name}</strong>`,
      html: `
        <img src="${user.photoURL || rider.image || "/default.png"}" 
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
      focusConfirm: false,
      confirmButtonText: "Close",
      width: 450,
      background: "#1f2937",
      color: "#fff",
    });
  };

  const handleSearch = () => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) setFilteredRiders(riders);
    else setFilteredRiders(riders.filter((r) => r.name.toLowerCase().includes(term)));
  };

  if (isLoading)
    return <p className="text-center py-10">Loading approved riders...</p>;
  if (error)
    return (
      <p className="text-center text-red-500 py-10">Error loading riders.</p>
    );

  return (
    <div className="p-4 md:p-10 text-secondary">
      <h1 className="text-lg md:text-3xl font-extrabold text-secondary mb-4">
        Approved Riders ({riders.length})
      </h1>

      {/* Search Bar */}
      <div className="mb-6 flex gap-2">
        <input
          type="text"
          placeholder="Search rider by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="py-2 pl-4 w-full border rounded-md bg-white text-secondary text-sm"
        />
        <button
          onClick={handleSearch}
          className="btn btn-primary text-black px-4 py-2 text-sm"
        >
          Search
        </button>
      </div>

      <div className="overflow-hidden rounded-xl shadow-lg">
        <table className="table-fixed w-full bg-white text-sm">
          <colgroup>
            <col className="w-6" /> {/* No */}
            <col className="w-20" /> {/* Name */}
            <col className="w-24" /> {/* Email */}
            <col className="w-16" /> {/* Phone */}
            <col className="w-16" /> {/* Region */}
            <col className="w-16" /> {/* District */}
            <col className="w-16" /> {/* Bike Brand */}
            <col className="w-16" /> {/* Bike Reg */}
            <col className="w-20" /> {/* Applied On */}
            <col className="w-20" /> {/* Approved On */}
            <col className="w-12" /> {/* Role */}
            <col className="w-28" /> {/* Actions */}
          </colgroup>

          <thead className="bg-primary text-black">
            <tr>
              <th className="py-2 px-1">No.</th>
              <th className="py-2 px-1">Name</th>
              <th className="py-2 px-1">Email</th>
              <th className="py-2 px-1">Phone</th>
              <th className="py-2 px-1">Region</th>
              <th className="py-2 px-1">District</th>
              <th className="py-2 px-1">Bike Brand</th>
              <th className="py-2 px-1">Bike Reg.</th>
              <th className="py-2 px-1">Applied On</th>
              <th className="py-2 px-1">Approved On</th>
              <th className="py-2 px-1">Role</th>
              <th className="py-2 px-1">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredRiders.map((rider, index) => (
              <tr key={rider._id} className="hover align-top">
                <td className="py-1 px-1">{index + 1}</td>
                <td className="py-1 px-1 font-semibold">
                  <ClickExpandCell>{rider.name}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{rider.email}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{rider.phone}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{rider.region}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{rider.district}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{rider.bikeBrand}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{rider.bikeRegNumber}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{formatDate(rider.createdAt)}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{formatDate(rider.approvedAt)}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <ClickExpandCell>{rider.role}</ClickExpandCell>
                </td>
                <td className="py-1 px-1">
                  <div className="flex flex-col gap-1">
                    <button
                      className="btn btn-xs btn-info text-accent w-full"
                      onClick={() => handleView(rider)}
                    >
                      View
                    </button>
                    <button className="btn btn-xs btn-success text-accent w-full">
                      Active
                    </button>
                    <button
                      className="btn btn-xs btn-warning text-black w-full"
                      onClick={() => handleDeactivate(rider._id)}
                    >
                      Deactive
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
