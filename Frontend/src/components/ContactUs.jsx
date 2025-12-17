import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthProvider.jsx' 

const ContactUs = () => {
  const [authUser] = useAuth();
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    defaultValues: {
      name: authUser?.fullname || '',
      email: authUser?.email || '',
      message: ''
    }
  })
  const [success, setSuccess] = useState(false)

  React.useEffect(() => {
    if (authUser) {
      reset({
        name: authUser.fullname || '',
        email: authUser.email || '',
        message: ''
      })
    }
  }, [authUser, reset])

  const onSubmit = (data) => {
    console.log('Contact form submitted:', data)
    setSuccess(true)
    // reset, preserving name/email if user is logged in
    reset({
      name: authUser?.fullname || '',
      email: authUser?.email || '',
      message: ''
    })
    setTimeout(() => setSuccess(false), 3500)
  }

  return (
    <div className='max-w-3xl mx-auto px-4 pt-20'>
      <form onSubmit={handleSubmit(onSubmit)} className='bg-base-100 dark:bg-slate-900 dark:text-white p-6 rounded-lg shadow-md'>
        <h1 className='text-2xl font-semibold mb-4'>Contact Us</h1>

        {success && (
          <div className='mb-4 p-3 rounded bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100'>
            Thank you — your message has been sent.
          </div>
        )}

        <div className='mb-4'>
          <label className='block text-sm mb-1 font-medium'>Name</label>
          <input
            type='text'
            placeholder='Enter your name'
            {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name is too short' } })}
            className={`w-full px-3 py-2 border rounded outline-none bg-white dark:bg-slate-800 ${errors.name ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'} text-gray-900 dark:text-white`}
          />
          {errors.name && <p className='text-sm text-red-500 mt-1'>{errors.name.message}</p>}
        </div>

        <div className='mb-4'>
          <label className='block text-sm mb-1 font-medium'>Email</label>
          <input
            type='email'
            placeholder='Enter your email'
            {...register('email', { required: 'Email is required', pattern: { value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/, message: 'Invalid email address' } })}
            className={`w-full px-3 py-2 border rounded outline-none bg-white dark:bg-slate-800 ${errors.email ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'} text-gray-900 dark:text-white`}
          />
          {errors.email && <p className='text-sm text-red-500 mt-1'>{errors.email.message}</p>}
        </div>

        <div className='mb-4'>
          <label className='block text-sm mb-1 font-medium'>Message</label>
          <textarea
            rows={6}
            placeholder='Type your message'
            {...register('message', { required: 'Message is required', minLength: { value: 10, message: 'Message must be at least 10 characters' } })}
            className={`w-full px-3 py-2 border rounded outline-none bg-white dark:bg-slate-800 ${errors.message ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'} text-gray-900 dark:text-white`}
          />
          {errors.message && <p className='text-sm text-red-500 mt-1'>{errors.message.message}</p>}
        </div>

        <div className='text-right'>
          <button type='submit' className='btn btn-primary'>Submit</button>
        </div>
      </form>
    </div>
  )
}

export default ContactUs
