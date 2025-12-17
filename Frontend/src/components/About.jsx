import React from 'react'
import banner from '../../public/Banner.png'
import Footer from './Footer'

const About = () => {
  return (
    <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 pt-20'>
      <div className='flex flex-col md:flex-row items-center gap-8 md:gap-16'>
        <div className='w-full md:w-1/2'>
          <h1 className='text-3xl md:text-4xl font-bold mb-4'>About Our BookStore</h1>
          <p className='text-lg mb-4'>
            We aim to create a friendly learning environment by collecting quality books across categories and making them available — free and paid — so you can learn and grow every day.
          </p>
          <p className='text-base text-gray-600 dark:text-gray-300 mb-6'>
            Our platform includes well-structured courses, curated reading lists and community-driven recommendations. We focus on practical learning with resources you can trust.
          </p>

          <div className='grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6'>
            <div className='text-center p-3 border rounded'>
              <div className='text-2xl font-semibold'>100+</div>
              <div className='text-sm text-gray-500'>Courses</div>
            </div>
            <div className='text-center p-3 border rounded'>
              <div className='text-2xl font-semibold'>2000+</div>
              <div className='text-sm text-gray-500'>Books</div>
            </div>
            <div className='text-center p-3 border rounded'>
              <div className='text-2xl font-semibold'>10k+</div>
              <div className='text-sm text-gray-500'>Students</div>
            </div>
          </div>

          <div className='flex gap-4'>
            <a href='/' className='btn btn-secondary'>Explore Courses</a>
            <a href='/contact' className='btn btn-outline'>Contact Us</a>
          </div>
        </div>

        <div className='w-full md:w-1/2'>
          <img src={banner} alt='about banner' className='rounded-lg shadow-md w-full h-auto' />
        </div>
      </div>

      <div className='mt-16 mb-10'>
        <h2 className='text-2xl font-bold mb-4'>Why choose us?</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <div className='p-6 border rounded shadow-sm'>
            <h3 className='font-semibold mb-2'>Curated content</h3>
            <p className='text-sm text-gray-600 dark:text-gray-300'>High-quality books and courses handpicked by experts.</p>
          </div>
          <div className='p-6 border rounded shadow-sm'>
            <h3 className='font-semibold mb-2'>Flexible Learning</h3>
            <p className='text-sm text-gray-600 dark:text-gray-300'>Learn at your pace with structured paths and free resources.</p>
          </div>
          <div className='p-6 border rounded shadow-sm'>
            <h3 className='font-semibold mb-2'>Community</h3>
            <p className='text-sm text-gray-600 dark:text-gray-300'>Join a community of learners and share knowledge.</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default About
