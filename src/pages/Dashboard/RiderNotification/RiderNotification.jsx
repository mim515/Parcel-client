"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

export default function RiderNotifications() {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { data: notifications = [] } = useQuery({
    queryKey: ["rider-notifications"],
    queryFn: async () => {
      const res = await axiosSecure.get("/notifications");
      return res.data;
    },
  });

  const markRead = useMutation({
    mutationFn: (id) =>
      axiosSecure.patch(`/notifications/read/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["rider-notifications"]);
    },
  });

  return (
    <div className="relative text-secondary">
      <button className="btn btn-ghost">
        🔔
        {notifications.some((n) => !n.isRead) && (
          <span className="badge badge-error ml-1">New</span>
        )}
      </button>

      <div className="absolute right-0 mt-2 w-80 bg-white shadow rounded-lg">
        {notifications.length === 0 && (
          <p className="p-4 text-center">No notifications</p>
        )}

        {notifications.map((n) => (
          <div
            key={n._id}
            className={`p-3 border-b ${
              n.isRead ? "" : "bg-gray-100"
            }`}
          >
            <p className="font-semibold">{n.title}</p>
            <p className="text-sm">{n.message}</p>
            {!n.isRead && (
              <button
                className="text-xs text-blue-500"
                onClick={() => markRead.mutate(n._id)}
              >
                Mark as read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
