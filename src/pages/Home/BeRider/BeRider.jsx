"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import UseAuth from "../../../hooks/UseAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import Swal from "sweetalert2";

// Import warehouse.json
import serviceCentersData from "../../../assets/warehouses.json";

export default function BeRider() {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  const [regions, setRegions] = useState([]);
  const [districtOptions, setDistrictOptions] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm();

  const selectedRegion = watch("region");

  // Extract unique regions from JSON
  useEffect(() => {
    const uniqueRegions = Array.from(
      new Set(serviceCentersData.map((item) => item.region).filter(Boolean))
    );
    setRegions(uniqueRegions);
  }, []);

  // Update district options when region changes
  useEffect(() => {
    if (!selectedRegion) {
      setDistrictOptions([]);
      setValue("district", "");
      return;
    }

    const districts = serviceCentersData
      .filter((item) => item.region === selectedRegion)
      .map((item) => item.district)
      .filter(Boolean);

    // Make districts unique
    const uniqueDistricts = Array.from(new Set(districts));

    setDistrictOptions(uniqueDistricts);
    setValue("district", "");
  }, [selectedRegion, setValue]);

  const onSubmit = async (data) => {
    try {
      const riderData = {
        ...data,
        name: user?.displayName || "",
        email: user?.email || "",
        status: "pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await axiosSecure.post("/riders", riderData)
      
      .then(res =>  {
        if(res.data.insertedId) {
          Swal.fire("Success", "Bike application submitted!", "success");
          reset();
        }
        
      })
      console.log(riderData)
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Failed to submit application", "error");
    }
  };

  return (
    <div className="flex justify-between items-center ">
      <div className="flex flex-1 justify-center items-center py-12 px-12 ">
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-white">
        {/* Name */}
        <div>
          <h2 className="text-white mb-4 font-extrabold text-lg md:text-4xl">Become a Rider</h2>
          <label className="block font-medium mb-1">Name</label>
          <input
            type="text"
            value={user?.displayName || ""}
            readOnly
            className="w-[450px] border rounded px-3 py-2 "
            {...register("name")}
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            value={user?.email || ""}
            readOnly
            className="w-[450px]  border rounded px-3 py-2 "
            {...register("email")}
          />
        </div>

         {/* Age */}
        <div>
          <label className="block font-medium mb-1">Age</label>
          <input
            type="number"
            placeholder="Enter your age"
            className="w-[450px]  border rounded px-3 py-2"
            {...register("age", { required: "age is required" })}
          />
          {errors.age && (
            <p className="text-red-500 text-sm">{errors.age.message}</p>
          )}
        </div>

        {/* Region */}
        <div>
          <label className="block font-medium mb-1">Region</label>
          <select
            {...register("region", { required: "Region is required" })}
            className="w-[450px]  border rounded px-3 py-2"
          >
            <option value="">Select region</option>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
          {errors.region && (
            <p className="text-red-500 text-sm">{errors.region.message}</p>
          )}
        </div>

        {/* District */}
        <div>
          <label className="block font-medium mb-1">District</label>
          <select
            {...register("district", { required: "District is required" })}
            className="w-[450px]  border rounded px-3 py-2"
          >
            <option value="">Select district</option>
            {districtOptions.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
          {errors.district && (
            <p className="text-red-500 text-sm">{errors.district.message}</p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block font-medium mb-1">Phone Number</label>
          <input
            type="number"
            placeholder="Enter phone number"
            className="w-[450px]  border rounded px-3 py-2"
            {...register("phone", { required: "Phone is required" })}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm">{errors.phone.message}</p>
          )}
        </div>

        {/* National ID */}
        <div>
          <label className="block font-medium mb-1">National ID</label>
          <input
            type="text"
            placeholder="Enter NID number"
            className="w-[450px]  border rounded px-3 py-2"
            {...register("nationalId", { required: "National ID is required" })}
          />
          {errors.nationalId && (
            <p className="text-red-500 text-sm">{errors.nationalId.message}</p>
          )}
        </div>

        {/* Bike Brand */}
        <div>
          <label className="block font-medium mb-1">Bike Brand</label>
          <input
            type="text"
            placeholder="Enter bike brand"
            className="w-[450px]  border rounded px-3 py-2"
            {...register("bikeBrand", { required: "Bike brand is required" })}
          />
          {errors.bikeBrand && (
            <p className="text-red-500 text-sm">{errors.bikeBrand.message}</p>
          )}
        </div>

        {/* Bike Registration Number */}
        <div>
          <label className="block font-medium mb-1">
            Bike Registration Number
          </label>
          <input
            type="text"
            placeholder="Enter registration number"
            className="w-[450px]  border rounded px-3 py-2"
            {...register("bikeRegNumber", {
              required: "Registration number is required",
            })}
          />
          {errors.bikeRegNumber && (
            <p className="text-red-500 text-sm">
              {errors.bikeRegNumber.message}
            </p>
          )}
        </div>

        {/* Additional Information */}
        <div>
          <label className="block font-medium mb-1">
            Additional Information
          </label>
          <textarea
            placeholder="Any other relevant info"
            className="w-[450px]  border rounded px-3 py-2"
            {...register("additionalInfo")}
          />
        </div>

        <button
          type="submit"
          className="w-[450px]   text-black py-2 rounded bg-primary transition"
        >
          Submit Application
        </button>
      </form>
    </div>
    <div className="flex-1 justify-center items-center">
      <img src="src/assets/agent-pending.png" alt="" />
    </div>
    </div>
  );
}
