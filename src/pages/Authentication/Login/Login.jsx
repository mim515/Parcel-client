import React from 'react'
import { useForm } from 'react-hook-form';
import { Link, useLocation, useNavigate } from 'react-router';
import SocialLogin from '../SocialLogin/SocialLogin';
import UseAuth from '../../../hooks/UseAuth';

export default function Login() {

  const {register, handleSubmit, formState: { errors }} = useForm();
  const {signIn} = UseAuth();

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from || '/';

  const onSubmit = data => {
    signIn(data.email, data.password)
    .then(result => {
      console.log(result.user)
      navigate(from);
    })
    .catch(error => console.log(error))
  }
  return (
    <div className=" my-auto text-black">
      <div className="">
        <h1 className='text-secondary mb-4 font-extrabold text-lg md:text-3xl'>Please Login</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <fieldset className="fieldset">
          <label className="label font-bold para">Email</label>
          <input type="email" {...register('email')} className="input  py-4 px-7 rounded-lg border-2 border-secondary mb-4" placeholder="Email" />

          <label className="label font-bold para">Password</label>
          <input type="password" 
        
          {...register('password', {required: true, minLength:6})} 
          className="input py-4 px-7 rounded-lg border-2 border-secondary mb-4" placeholder="Password" />
          {
            errors.password?.type === 'required' && <p className='text-red-700'>Password is required</p>
          }
          {
            errors.password?.type === 'minLength' && <p className='text-red-700'>Password must be 6 characters</p>
          }

          

          <button className="btn btn-primary mb-5 text-black mt-4">Login</button>
          <div><a className="mt-5 text-secondary font-bold text-[16px]">Forgot password?</a></div>
        </fieldset>
        <p><small className='para'>New to this website? <Link state={{from}} className="btn btn-primary text-black ml-4" to ='/register'>Register</Link> </small></p>
        
      </form>
      <SocialLogin></SocialLogin>
    </div>
    </div>
  )
}
