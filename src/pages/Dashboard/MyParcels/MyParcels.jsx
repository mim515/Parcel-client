import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import UseAuth from "../../../hooks/UseAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router";

/* Click-to-expand helper for any cell */
function ClickExpandCell({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen(!open)}
      title={open ? "Click to collapse" : "Click to expand"}
      className={`cursor-pointer transition-all duration-200 max-w-full ${
        open
          ? "whitespace-normal break-words"
          : "whitespace-nowrap overflow-hidden text-ellipsis"
      }`}
    >
      {children}
    </div>
  );
}

export default function MyParcels() {
  const { user } = UseAuth();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const userEmail = user?.email || user?.providerData?.[0]?.email;

  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["my-parcels", userEmail],
    enabled: !!userEmail,
    queryFn: async () => {
      const res = await axiosSecure.get(`/user/parcels?email=${userEmail}`);
      return res.data;
    },
  });

  const [viewParcel, setViewParcel] = useState(null);

  const formatDate = (dateStr) => new Date(dateStr).toLocaleString();

  const handleView = (parcel) => setViewParcel(parcel);
  const handleCloseView = () => setViewParcel(null);

  const handleDelete = async (parcelId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axiosSecure.delete(`/parcels/${parcelId}`).then((res) => {
            if (res.data.deletedCount) {
              Swal.fire("Deleted!", "Parcel has been deleted.", "success");
            }
            refetch();
          });
        } catch (err) {
          console.error(err);
          Swal.fire("Error!", "Failed to delete parcel.", "error");
        }
      }
    });
  };

  const handlePay = async (parcelId) => {
    navigate(`/dashboard/payment/${parcelId}`);
  };

  return (
    <div className="m-4 md:m-10 bg-white p-4 md:p-8 rounded-3xl">
      <h1 className="text-lg md:text-3xl text-secondary font-extrabold my-4">
        My Parcels ({parcels.length})
      </h1>

      <div className="w-full overflow-x-auto">
        <table className="w-full border border-gray-300 table-auto">
          <thead className="text-secondary bg-primary">
            <tr>
              <th className="py-2 px-2 text-left">Title</th>
              <th className="py-2 px-2 text-left">Tracking ID</th>
              <th className="py-2 px-2 text-left">Sender Contact</th>
              <th className="py-2 px-2 text-left">Receiver Contact</th>
              <th className="py-2 px-2 text-left">Created At</th>
              <th className="py-2 px-2 text-left">Cost</th>
              <th className="py-2 px-2 text-left">Payment Status</th>
              <th className="py-2 px-2 text-left">Actions</th>
            </tr>
          </thead>

          <tbody className="text-secondary">
            {parcels.map((parcel) => (
              <tr key={parcel._id} className="hover align-top">
                <td className="py-2 px-2 max-w-[150px]">
                  <ClickExpandCell>{parcel.title}</ClickExpandCell>
                </td>
                <td className="py-2 px-2 max-w-[150px]">
                  <ClickExpandCell>{parcel.trackingId}</ClickExpandCell>
                </td>
                <td className="py-2 px-2 max-w-[150px]">
                  <ClickExpandCell>{parcel.senderContact || "-"}</ClickExpandCell>
                </td>
                <td className="py-2 px-2 max-w-[150px]">
                  <ClickExpandCell>{parcel.receiverContact || "-"}</ClickExpandCell>
                </td>
                <td className="py-2 px-2 max-w-[150px]">
                  <ClickExpandCell>{formatDate(parcel.creation_date)}</ClickExpandCell>
                </td>
                <td className="py-2 px-2 max-w-[100px]">
                  <ClickExpandCell>{parcel.cost} Taka</ClickExpandCell>
                </td>
                <td className="py-2 px-2 max-w-[120px]">
                  <ClickExpandCell>
                    {parcel.payment_status === "paid" ? (
                      <span className="badge badge-success">Paid</span>
                    ) : (
                      <span className="badge badge-error">Unpaid</span>
                    )}
                  </ClickExpandCell>
                </td>
                <td className="py-2 px-2">
                  <div className="flex flex-wrap gap-2">
                    <button
                      className="btn btn-sm btn-primary text-black"
                      onClick={() => handleView(parcel)}
                    >
                      View
                    </button>
                    {parcel.payment_status === "unpaid" && (
                      <button
                        className="btn btn-sm btn-accent"
                        onClick={() => handlePay(parcel._id)}
                      >
                        Pay
                      </button>
                    )}
                    <button
                      className="btn btn-sm btn-outline btn-error"
                      onClick={() => handleDelete(parcel._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for viewing parcel details */}
      {viewParcel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="p-6 rounded-lg w-96 max-h-[90vh] text-secondary overflow-y-auto bg-white">
            <h3 className="text-xl mb-4">Parcel Details</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <strong>Title:</strong> {viewParcel.title}
              </li>
              <li>
                <strong>Sender:</strong> {viewParcel.senderName} - {viewParcel.senderContact}
              </li>
              <li>
                <strong>Receiver:</strong> {viewParcel.receiverName} - {viewParcel.receiverContact}
              </li>
              <li>
                <strong>Cost:</strong> {viewParcel.cost} Taka
              </li>
              <li>
                <strong>Payment Status:</strong> {viewParcel.payment_status}
              </li>
              <li>
                <strong>Tracking ID:</strong> {viewParcel.trackingId}
              </li>
              <li>
                <strong>Created At:</strong> {formatDate(viewParcel.creation_date)}
              </li>
            </ul>
            <button
              className="btn btn-sm btn-primary text-black mt-4"
              onClick={handleCloseView}
            >
              Close
            </button>
            <Link to="/">
              <button className="btn btn-primary text-black mt-3 ml-4">
                Back to Home
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
