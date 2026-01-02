// hooks/useUserRole.js
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "./useAxiosSecure";
import UseAuth from "./UseAuth";

export default function useUserRole() {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  // Only run the query when user.email exists
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["userRole", user?.email],
    queryFn: async () => {
      // Wait until email exists
      if (!user?.email) return "loading"; // temporary state
      try {
        const res = await axiosSecure.get(`/users/role/${encodeURIComponent(user.email)}`);
        console.log("Role API response:", res.data); // debug log
        return res.data?.role || "user";
      } catch (err) {
        console.error("Error fetching user role:", err);
        return "user";
      }
    },
    enabled: !!user?.email, // only fetch when email exists
    staleTime: 5 * 60 * 1000, // cache for 5 minutes
  });

  // If query returns 'loading', fallback to user until real role is fetched
  const role = data && data !== "loading" ? data : "user";

  return { role, isLoading, error, refetch };
}
