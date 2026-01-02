"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { useLoaderData, useNavigate } from "react-router";
import UseAuth from "../../hooks/UseAuth";
import useAxiosSecure from "../../hooks/useAxiosSecure";

export default function SendParcel({ user }) {
  const loaderData = useLoaderData();
  const serviceCenters = Array.isArray(loaderData) ? loaderData : [loaderData];

  const { user: currentUser } = UseAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      type: "document",
      title: "",
      weight: "",
      senderName: user || "",
      senderContact: user || "",
      senderRegion: "",
      senderDistrict: "",
      senderAddress: "",
      senderInstruction: "",
      receiverName: "",
      receiverContact: "",
      receiverRegion: "",
      receiverDistrict: "",
      receiverAddress: "",
      receiverInstruction: "",
    },
  });

  const [cost, setCost] = useState(0);
  const [costBreakdown, setCostBreakdown] = useState({ base: 0, extra: 0 });

  const watchType = watch("type");
  const watchSenderRegion = watch("senderRegion");
  const watchReceiverRegion = watch("receiverRegion");
  const watchWeight = watch("weight");

  const [senderDistrictOptions, setSenderDistrictOptions] = useState([]);
  const [receiverDistrictOptions, setReceiverDistrictOptions] = useState([]);

  // Calculate cost
  useEffect(() => {
    let base = 0;
    let extra = 0;

    if (watchType === "document") {
      base = 60;
      extra = watchSenderRegion !== watchReceiverRegion ? 20 : 0;
    } else if (watchType === "non-document") {
      if (!watchWeight || watchWeight <= 3) base = 110;
      else base = 110 + (watchWeight - 3) * 40;
      if (watchSenderRegion !== watchReceiverRegion) extra += 40;
    }

    setCost(base + extra);
    setCostBreakdown({ base, extra });
  }, [watchType, watchWeight, watchSenderRegion, watchReceiverRegion]);

  // Unique regions
  const regions = Array.from(
    new Set(serviceCenters.map((sc) => sc.region).filter(Boolean))
  );

  // Update district options when region changes
  useEffect(() => {
    if (watchSenderRegion) {
      const districts = serviceCenters
        .filter((sc) => sc.region === watchSenderRegion)
        .map((sc) => sc.district)
        .filter(Boolean);
      setSenderDistrictOptions(Array.from(new Set(districts)));
      setValue("senderDistrict", ""); // reset select when region changes
    } else {
      setSenderDistrictOptions([]);
    }
  }, [watchSenderRegion, serviceCenters, setValue]);

  useEffect(() => {
    if (watchReceiverRegion) {
      const districts = serviceCenters
        .filter((sc) => sc.region === watchReceiverRegion)
        .map((sc) => sc.district)
        .filter(Boolean);
      setReceiverDistrictOptions(Array.from(new Set(districts)));
      setValue("receiverDistrict", ""); // reset select when region changes
    } else {
      setReceiverDistrictOptions([]);
    }
  }, [watchReceiverRegion, serviceCenters, setValue]);

  // Tracking ID generator
  const generateTrackingId = () => {
    const timestamp = new Date().toISOString().replace(/[-:.TZ]/g, "");
    const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `PK-${timestamp}-${randomStr}`;
  };

  // Submit handler
  const onSubmit = async (data) => {
    Swal.fire({
      title: "Confirm Parcel",
      html: `
        <div style="text-align:left; font-size:16px;">
          <p><strong>Parcel Type:</strong> ${data.type}</p>
          ${
            data.type === "non-document"
              ? `<p><strong>Weight:</strong> ${data.weight} kg</p>`
              : ""
          }
          <hr />
          <p>Base Price: <strong>${costBreakdown.base} BDT</strong></p>
          ${
            costBreakdown.extra
              ? `<p>Outside District Extra: <strong>${costBreakdown.extra} BDT</strong></p>`
              : ""
          }
          <hr />
          <p style="font-size:18px;"><strong>Total Price: ${cost} BDT</strong></p>
        </div>
      `,
      showCancelButton: true,
      confirmButtonText: "Proceed to Payment",
      cancelButtonText: "Go Back to Edit",
      icon: "info",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const parcelToSave = {
            ...data,
            cost,
            costBreakdown,
            createdByEmail: currentUser?.email,
            payment_status: "unpaid",
            trackingId: generateTrackingId(),
            delivery_status: "submitted", // initial status
            createdAt: new Date(),
            status_history: [
              { status: "submitted", timestamp: new Date() }, // initial entry
            ],
          };

          const res = await axiosSecure.post("/parcels", parcelToSave);
          if (res.data.insertedId) {
            Swal.fire(
              "Success!",
              "Parcel has been saved. Redirecting to payment...",
              "success"
            );
          }
        } catch (error) {
          console.error(error);
          Swal.fire(
            "Error!",
            "Something went wrong while saving the parcel.",
            "error"
          );
        }
        navigate("/dashboard/myParcels");
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-12  py-7 shadow-md bg-base-100 rounded-lg">
      <h1 className="text-secondary mb-4 font-extrabold text-lg md:text-3xl">
        Add Parcel
      </h1>
      <p className="para mb-5">Fill the details to send your parcel.</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 text-secondary"
      >
        {/* Parcel Info */}
        <div className="border p-4 rounded space-y-4">
          <h2 className="font-semibold">Parcel Info</h2>

          <input
            type="text"
            placeholder="Parcel Title"
            {...register("title", { required: true })}
            className="border p-2 rounded w-full"
          />
          {errors.title && (
            <span className="text-red-500">Title is required</span>
          )}

          <div className="flex gap-4 items-center">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                value="document"
                {...register("type")}
                defaultChecked
              />
              Document
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" value="non-document" {...register("type")} />
              Non-Document
            </label>
          </div>

          {watchType === "non-document" && (
            <input
              type="number"
              placeholder="Weight (kg)"
              {...register("weight")}
              className="border p-2 rounded w-full"
            />
          )}
        </div>

        <div className="flex gap-3">
          {/* Sender Info */}
          <div className="border p-4 rounded w-1/2 space-y-4">
            <h2 className="font-semibold">Sender Info</h2>
            <div className="grid grid-cols-1 gap-4">
              <input
                placeholder="Name"
                {...register("senderName", { required: true })}
                className="border p-2 rounded"
              />
              <input
                placeholder="Contact"
                {...register("senderContact", { required: true })}
                className="border p-2 rounded"
              />

              <select
                {...register("senderRegion", { required: true })}
                className="border p-2 rounded"
              >
                <option value="">Select Region</option>
                {regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>

              <select
                {...register("senderDistrict", { required: true })}
                className="border p-2 rounded "
              >
                <option value="">Select District</option>
                {senderDistrictOptions.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Address"
                {...register("senderAddress", { required: true })}
                className="border p-2 rounded"
              />
              <textarea
                placeholder="Pick Up Instruction"
                {...register("senderInstruction")}
                className="border p-2 rounded"
              />
            </div>
          </div>

          {/* Receiver Info */}
          <div className="border p-4 rounded w-1/2 space-y-4">
            <h2 className="font-semibold">Receiver Info</h2>
            <div className="grid grid-cols-1 gap-4">
              <input
                placeholder="Name"
                {...register("receiverName", { required: true })}
                className="border p-2 rounded"
              />
              <input
                placeholder="Contact"
                {...register("receiverContact", { required: true })}
                className="border p-2 rounded"
              />

              <select
                {...register("receiverRegion", { required: true })}
                className="border p-2 rounded "
              >
                <option value="">Select Region</option>
                {regions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </select>

              <select
                {...register("receiverDistrict", { required: true })}
                className="border p-2 rounded "
              >
                <option value="">Select District</option>
                {receiverDistrictOptions.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>

              <textarea
                placeholder="Address"
                {...register("receiverAddress", { required: true })}
                className="border p-2 rounded"
              />
              <textarea
                placeholder="Delivery Instruction"
                {...register("receiverInstruction")}
                className="border p-2 rounded"
              />
            </div>
          </div>
        </div>

        <p className="font-semibold">Delivery Cost: {cost} BDT</p>
        <button type="submit" className="btn btn-primary text-black w-full">
          Submit
        </button>
      </form>
    </div>
  );
}
