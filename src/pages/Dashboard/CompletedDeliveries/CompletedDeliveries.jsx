"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import UseAuth from "../../../hooks/UseAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

export default function CompletedDeliveries() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const { user } = UseAuth(); // Firebase user
  const riderEmail = user?.email;

  // Fetch parcels
  const { data, isLoading, error } = useQuery({
    queryKey: ["rider-completed", riderEmail],
    enabled: !!riderEmail,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/rider/completed-deliveries?riderEmail=${riderEmail}`
      );
      // Ensure we return an array
      return Array.isArray(res.data) ? res.data : res.data.parcels || [];
    },
  });

  // Cash-out mutation
  const cashOutMutation = useMutation({
    mutationFn: (id) =>
      axiosSecure.patch(`/rider/cash-out/${id}?riderEmail=${riderEmail}`),
    onMutate: async (id) => {
      // Optional: optimistic update
      queryClient.setQueryData(["rider-completed", riderEmail], (oldData) =>
        oldData.map((p) =>
          p._id === id ? { ...p, riderCashedOut: true } : p
        )
      );
    },
    onSuccess: () => {
      Swal.fire({
        icon: "success",
        title: "Cash-out Requested",
        text: "Your request has been sent to admin.",
      });
      queryClient.invalidateQueries(["rider-completed"]);
    },
    onError: (err) => {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err?.response?.data?.message || "Something went wrong",
      });
    },
  });

  if (isLoading)
    return <p className="text-center py-10">Loading completed deliveries...</p>;

  if (error)
    return (
      <p className="text-center py-10 text-red-500">
        Error loading completed deliveries.
      </p>
    );

  // Filter parcels that are complete
  const completedParcels = data.filter(
    (p) => p.delivery_status === "complete"
  );

  if (completedParcels.length === 0)
    return <p className="text-center py-10">No completed deliveries yet.</p>;

  return (
    <div className="p-8 text-secondary">
      <h1 className="text-3xl font-bold mb-6">Completed Deliveries</h1>

      <div className="overflow-x-auto rounded-xl shadow">
        <table className="table w-full bg-white">
          <thead className="bg-primary text-black">
            <tr>
              <th>Tracking</th>
              <th>Cost</th>
              <th>Delivered At</th>
              <th>Admin Status</th>
              <th>Earning</th>
              <th>Cash-out</th>
            </tr>
          </thead>
          <tbody>
            {completedParcels.map((p) => {
              // Calculate earning: 80% if same district, 30% otherwise
              const earning =
                p.delivery_status === "complete"
                  ? p.senderDistrict === p.assigned_rider?.district
                    ? p.cost * 0.8
                    : p.cost * 0.3
                  : 0;

              return (
                <tr key={p._id}>
                  <td>{p.trackingId}</td>
                  <td>৳ {p.cost}</td>
                  <td>
                    {new Date(
                      p.updatedAt?.$date || p.updatedAt
                    ).toLocaleString("en-BD")}
                  </td>
                  <td>
                    {p.riderPaid ? (
                      <span className="badge badge-success">Approved</span>
                    ) : (
                      <span className="badge badge-warning">Pending</span>
                    )}
                  </td>
                  <td>৳ {earning.toFixed(2)}</td>
                  <td>
                    {p.riderPaid && !p.riderCashedOut ? (
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() =>
                          Swal.fire({
                            title: "Confirm Cash-out?",
                            text: `You will cash out ৳ ${earning.toFixed(2)}`,
                            icon: "warning",
                            showCancelButton: true,
                            confirmButtonText: "Yes, Cash-out",
                          }).then((result) => {
                            if (result.isConfirmed) {
                              cashOutMutation.mutate(p._id);
                            }
                          })
                        }
                      >
                        Cash-out
                      </button>
                    ) : p.riderCashedOut ? (
                      <span className="text-sm text-gray-500">
                        Cashed Out
                      </span>
                    ) : (
                      <span className="text-sm text-gray-400">—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
