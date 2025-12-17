import React, { useRef, useState } from 'react'
import axios from 'axios';
import { useForm } from "react-hook-form"
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthProvider.jsx';
import { useNavigate } from 'react-router-dom';


const Login = ({ openOnMount = false }) => {

    const [isLogin, setIsLogin] = useState(true);
    const [authUser, setAuthUser] = useAuth();
    const navigate = useNavigate();

     const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setFocus,
  } = useForm();

    const dialogRef = useRef(null);

    // open modal when the component mounts if requested (used for /login route)
    React.useEffect(() => {
      if (openOnMount) {
        dialogRef.current?.showModal();
        // focus the appropriate field after opening using setFocus (avoids interfering with register)
        const t = setTimeout(() => {
          if (isLogin) {
            setFocus('email');
          } else {
            setFocus('fullname');
          }
        }, 50);
        return () => clearTimeout(t);
      }
    }, [openOnMount, isLogin, setFocus]);

    const onSubmit = async (data) => {
       const userInfo = { 
        fullname: data.fullname,
        email: data.email,
        password: data.password,
      };
      
      await axios.post(isLogin ? 'http://localhost:3000/user/login' : 'http://localhost:3000/user/signup', userInfo)
        .then((res) => {
          console.log('Success:', res.data);
          if(res.data){
           toast.success(isLogin ? 'Login Successful' : 'Signup Successful');
            localStorage.setItem('userInfo', JSON.stringify(res.data.user));
            // update auth context so app reacts immediately
            setAuthUser(res.data.user);
            // close dialog and reset to login view
            dialogRef.current?.close();
            setIsLogin(true);
            reset();
            // navigate home after successful login/signup
            navigate('/');
          }
        })
        .catch((error) => {
        if(error.response){
            toast.error(error.response.data.message);
        }
        });

    };

  return (
    <div>
      <dialog id="my_modal_3" ref={dialogRef} className="modal" onClose={() => { setIsLogin(true); reset(); if (openOnMount) navigate('/'); }}>
        <div className="modal-box">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
              onClick={() => {
                dialogRef.current?.close();
                setIsLogin(true);
                reset();
                if (openOnMount) navigate('/');
              }}
            >
              ✕
            </button>

            <h3 className="font-bold text-lg">{isLogin ? 'Login' : 'Signup'}</h3>

            {/* Signup name field */}
            {!isLogin && (
              <div className='mt-4 space-y-2 py-1'>
                <label className='block text-sm mb-1'>Name</label>
                <input
                  {...register('fullname', { required: true })}
                  type='text'
                  placeholder='Enter your name'
                  className='w-80 px-3 border rounded outline-none'
                />
                {errors.fullname && <p className='text-sm text-red-500'>Name is required</p>}
              </div>
            )}

            {/* Email */}
            <div className='mt-4 space-y-2 py-1'>
              <label className='block text-sm mb-1'>Email</label>
              <input
                {...register('email', { required: true })}
                type='email'
                placeholder='Enter your email'
                className='w-80 px-3 border rounded outline-none'
              />
              {errors.email && <p className='text-sm text-red-500'>Email is required</p>}
            </div>

            {/* Password */}
            <div className='mt-4 space-y-2 py-1'>
              <label className='block text-sm mb-1'>Password</label>
              <input
                {...register('password', { required: true })}
                type='password'
                placeholder='Enter your password'
                className='w-80 px-3 border rounded outline-none'
              />
              {errors.password && <p className='text-sm text-red-500'>Password is required</p>}
            </div>

            <div className='flex justify-around mt-6'>
              <button type='submit' className='bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200 cursor-pointer'>
                {isLogin ? 'Login' : 'Signup'}
              </button>

              <p>
                {isLogin ? 'Not registered? ' : 'Already registered? '}
                <span className='underline text-blue-500 cursor-pointer' onClick={() => setIsLogin((s) => !s)}>
                  {isLogin ? 'Signup' : 'Login'}
                </span>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  )
}

export default Login
