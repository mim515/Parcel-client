import React, { useState } from "react";
import { useForm } from "react-hook-form";
import UseAuth from "../../../hooks/UseAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import axios from "axios";
import useAxios from "../../../hooks/useAxios";

export default function Register() {
  const { register, handleSubmit, formState: {errors} } = useForm();
  const {createUser, updateUserProfile} = UseAuth();
  const [profilePic, setProfilePic] = useState('');
  const axiosInstance = useAxios();

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';

  const onSubmit = (data) => {
    console.log(data);
    createUser(data.email, data.password)
    .then(async (result) => {
      console.log(result.user)

      const userProfile = {
        displayName : data.name,
        photoURL : profilePic
      }

      //update userinfo in the databse
      const userInfo = {
        email: data.email,
        role: 'user', //defalt role
        created_at: new Date().toISOString(),
        last_log_in: new Date().toISOString()
      }

      const userRes = await axiosInstance.post('/users', userInfo);
      console.log(userRes.data);

      //update user profile in firebase
      updateUserProfile(userProfile)
      .then(() => {
        console.log('profile name pic updated')
        navigate(from);
      })
      .catch(error => {
        console.log(error)
      })
    })
    .catch(error => {
      console.log(error);
    })
  };

  const handleImageUpload = async(e)  => {
    const image = e.target.files[0];
    console.log(image);
    const formData = new FormData();
    formData.append('image', image);
    const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`;
    const res = await axios.post(imageUploadUrl , formData)
    setProfilePic(res.data.data.url);
  }

  return (
    <div className=" my-auto text-black"> 
      <div className="">
      <div className="">
        <h1 className="text-secondary mb-4 font-extrabold text-lg md:text-3xl">Create An Account!</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset className="fieldset">
            {/* photos field */}
            <label className="label font-bold para">Your Profile</label>
            <input
              type="file"
              {...register("picture", {required: true})}
              onChange={handleImageUpload}
              className="input py-4 px-7 rounded-lg border-2 border-secondary mb-4"
              placeholder="Your Profile picture"
            />
            {
              errors.picture?.type === 'required' && <p className="text-red-500">Picture is required</p>
            }

            {/* 👇 Preview Image (ADDED, NO DESIGN CHANGES) */}
            {profilePic && (
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-secondary mb-4">
                <img src={profilePic} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}

            {/* name field */}
            <label className="label font-bold para">Name</label>
            <input
              type="text"
              {...register("name", {required: true})}
              className="input  py-4 px-7 rounded-lg border-2 border-secondary mb-4"
              placeholder="Name"
            />
            {
              errors.name?.type === 'required' && <p className="text-red-500">Name is required</p>
            }

            {/* email field */}
            <label className="label font-bold para">Email</label>
            <input
              type="email"
              {...register("email", {required: true})}
              className="input  py-4 px-7 rounded-lg border-2 border-secondary mb-4"
              placeholder="Email"
            />
            {
              errors.email?.type === 'required' && <p className="text-red-500">Email is required</p>
            }

            {/* password field */}
            <label className="label font-bold para">Password</label>
            <input
              type="password"
              {...register("password", {required: true, minLength: 6})}
              className="input  py-4 px-7 rounded-lg border-2 border-secondary  mb-4"
              placeholder="Password"
            />
            {
              errors.password?.type === 'required' && <p className="text-red-500">Password is required</p>
            }
            {
              errors.password?.type === 'minLength' && <p className="text-red-500">Password must be 6 characters or longer</p>
            }

            <button className="btn btn-primary text-black mt-4">Register</button>
            <div>
              <a className="mt-5 text-secondary font-bold text-[16px]">Forgot password?</a>
            </div>
          </fieldset>

          <p>
            <small className="para ">
              Already have an account?
              <Link className=" btn btn-primary  text-black" to='/login'>Login</Link>
            </small>
          </p>
        </form>

        <SocialLogin></SocialLogin>
      </div>
    </div>
    </div>
  );
}
