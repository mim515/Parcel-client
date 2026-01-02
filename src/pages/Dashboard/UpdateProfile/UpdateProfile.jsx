"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import axios from "axios";
import { FaCamera } from "react-icons/fa";
import UseAuth from "../../../hooks/UseAuth";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

export default function UpdateProfile() {
  const { user, setUser } = UseAuth(); // Make sure your UseAuth context exposes setUser
  const axiosSecure = useAxiosSecure();
  const [profilePic, setProfilePic] = useState(user?.photoURL || "");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
    },
  });

  // Upload image to imgbb
  const handleImageUpload = async (e) => {
    const image = e.target.files[0];
    if (!image) return;

    const formData = new FormData();
    formData.append("image", image);
    const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`;

    try {
      const res = await axios.post(imageUploadUrl, formData);
      setProfilePic(res.data.data.url);
    } catch (err) {
      console.error(err);
      Swal.fire("Error!", "Image upload failed.", "error");
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const res = await axiosSecure.put("/update-profile", {
        email: user.email,
        name: data.name,
        phone: data.phone,
        photoURL: profilePic,
      });

      if (res?.data?.success) {
        Swal.fire("Success!", "Profile updated successfully.", "success");
        // Update UseAuth context so UI reflects new data
        setUser(res.data.user);
      } else {
        Swal.fire("Error!", res?.data?.message || "Profile update failed.", "error");
      }
    } catch (err) {
      console.error("Profile Update Error:", err.response || err);
      Swal.fire(
        "Error!",
        err?.response?.data?.message || "Something went wrong",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-50 via-white to-blue-50 p-4">
      <div className="max-w-4xl w-full text-secondary p-8 bg-white rounded-3xl shadow-2xl">
        <h1 className="text-4xl font-extrabold text-primary mb-8 text-center">
          Update Your Profile
        </h1>

        <div className="flex flex-col md:flex-row gap-10 items-center">
          {/* Profile Picture */}
          <div className="relative group">
            <img
              src={profilePic || "/default-avatar.png"}
              alt="Profile"
              className="w-44 h-44 md:w-52 md:h-52 rounded-full object-cover border-4 border-primary shadow-lg"
            />
            <label className="absolute bottom-2 right-2 bg-primary p-3 rounded-full text-secondary cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
              <FaCamera />
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>

          {/* Profile Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex-1 space-y-5 text-secondary bg-white p-8 rounded-2xl shadow-md"
          >
            <div>
              <label className="font-semibold ">Name</label>
              <input
                type="text"
                {...register("name", { required: true })}
                className="w-full border p-3 rounded-xl mt-2 focus:ring-2 focus:ring-primary focus:outline-none transition"
              />
              {errors.name && <span className="text-red-500 text-sm">Name is required</span>}
            </div>

            <div>
              <label className="font-semibold ">Email</label>
              <input
                type="email"
                {...register("email")}
                readOnly
                className="w-full border p-3 rounded-xl mt-2 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="font-semibold ">Phone</label>
              <input
                type="text"
                {...register("phone")}
                className="w-full border p-3 rounded-xl mt-2 focus:ring-2 focus:ring-primary focus:outline-none transition"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary transition duration-300 text-secondary font-bold py-3 rounded-xl shadow-lg  transform hover:scale-105"
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
