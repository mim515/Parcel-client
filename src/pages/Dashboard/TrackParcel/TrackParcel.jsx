import React, { useState } from "react";
import useAddTrackingUpdate from "../../../hooks/useAddTrackingUpdate";
import UseAuth from "../../../hooks/UseAuth";

export default function TrackParcelPage() {
  const {user} = UseAuth();
  const [parcelId, setParcelId] = useState(""); // input by user
  const [status, setStatus] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const { addTrackingUpdate, loading, error, success } = useAddTrackingUpdate();
  const [trackingUpdates, setTrackingUpdates] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!parcelId) {
      alert("Please enter a tracking ID first!");
      return;
    }

    await addTrackingUpdate({ parcelId, status, location, message, updated_by: "admin" });

    setStatus("");
    setLocation("");
    setMessage("");
  };


 const handleTrack = async (e) => {
  e.preventDefault();
  if (!parcelId) return alert("Parcel ID is required");

  try {
    const res = await addTrackingUpdate({
      parcelId,
      status,
      location,
      message,
      updated_by: user?.email || "admin",
    });

    // Add the new tracking update to the list immediately
    setTrackingUpdates(prev => [...prev, res.tracking]);

    // Reset form
    setStatus("");
    setLocation("");
    setMessage("");

  } catch (err) {
    console.error(err);
  }
};

  return (
    <div className="p-4 text-white">
      <h2 className="text-xl font-semibold mb-3 text-yellow-400">Track a Parcel</h2>

      

      {/* Step 2: Add Tracking Update */}
      <form onSubmit={handleSubmit} className="p-4 shadow rounded bg-gray-900 text-gray-200">
        <select
          className="border p-2 w-full mb-3 bg-gray-800 text-gray-200"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          required
        >
          <option value="">Select Status</option>
          <option value="Booked">Booked</option>
          <option value="In Transit">In Transit</option>
          <option value="Arrived at Hub">Arrived at Hub</option>
          <option value="Out for Delivery">Out for Delivery</option>
          <option value="Delivered">Delivered</option>
        </select>

        <input
          type="text"
          placeholder="Location"
          className="border p-2 w-full mb-3 bg-gray-800 text-gray-200"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <textarea
          className="border p-2 w-full mb-3 bg-gray-800 text-gray-200"
          placeholder="Update message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 text-gray-200 px-4 py-2 rounded"
        >
          {loading ? "Updating..." : "Add Update"}
        </button>

        {error && <p className="text-red-500 mt-2">{error}</p>}
        {success && <p className="text-green-500 mt-2">{success}</p>}

        <p>Show update {trackingUpdates}</p>
      </form>
    </div>
  );
}
