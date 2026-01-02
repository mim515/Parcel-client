import { useState } from "react";
import useAxiosSecure from "./useAxiosSecure";


export default function useAddTrackingUpdate() {
  
  const axiosSecure = useAxiosSecure();
  

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const addTrackingUpdate = async ({ parcelId, status, location, message, updated_by }) => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await axiosSecure.post("/tracking", {
        parcelId,
        status,
        location,
        message,
        updated_by 
      });

      setSuccess(res.data.message || "Tracking update added successfully!");
      return res.data;

    } catch (err) {
      setError(err.response?.data?.error || "Failed to add tracking update");
      throw err;

    } finally {
      setLoading(false);
    }
  };

  return {
    addTrackingUpdate,
    loading,
    error,
    success,
  };
}
