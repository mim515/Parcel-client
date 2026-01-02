// // hooks/useTrackingLogger.js
// import { useState } from "react";
// import { useMutation } from "@tanstack/react-query";
// import useAxiosSecure from "./useAxiosSecure";
// import Swal from "sweetalert2";

// export default function useTrackingLogger() {
//   const axiosSecure = useAxiosSecure();
//   const [trackingData, setTrackingData] = useState({
//     trackingId: null,
//     parcelDetails: null,
//     currentStatus: null,
//     location: null,
//     updatedBy: null,
//     history: [], // array of tracking steps
//   });

//   const { mutate: fetchParcel, isLoading, isError, error } = useMutation(
//     async (trackingId) => {
//       if (!trackingId) throw new Error("Tracking ID is required");

//       const res = await axiosSecure.get(`/parcels/track/${trackingId}`);
//       return res.data;
//     },
//     {
//       onSuccess: (data) => {
//         setTrackingData({
//           trackingId: data.trackingId,
//           parcelDetails: data,
//           currentStatus: data.delivery_status,
//           location: data.current_location || null,
//           updatedBy: data.updated_by || null,
//           history: data.status_history || [],
//         });
//       },
//       onError: (err) => {
//         console.error(err);
//         setTrackingData({
//           trackingId: null,
//           parcelDetails: null,
//           currentStatus: null,
//           location: null,
//           updatedBy: null,
//           history: [],
//         });
//         Swal.fire("Error", err.message || "Parcel not found", "error");
//       },
//     }
//   );

//   const logTrackingStep = async ({ parcelId, status, location, updatedBy }) => {
//     try {
//       const res = await axiosSecure.post(`/parcels/log-tracking`, {
//         parcelId,
//         status,
//         location,
//         updatedBy,
//       });

//       // Update local state after logging step
//       setTrackingData((prev) => ({
//         ...prev,
//         currentStatus: status,
//         location,
//         updatedBy,
//         history: [
//           ...prev.history,
//           { status, location, updatedBy, timestamp: new Date().toISOString() },
//         ],
//       }));

//       return res.data;
//     } catch (err) {
//       console.error("Error logging tracking step:", err);
//       Swal.fire("Error", "Failed to log tracking step", "error");
//     }
//   };

//   return {
//     trackingData,
//     fetchParcel,
//     logTrackingStep,
//     isLoading,
//     isError,
//     error,
//   };
// }
