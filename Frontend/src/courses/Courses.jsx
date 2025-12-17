import React from 'react'
import Navbar from '../components/Navbar'
import Course from '../components/course.jsx'
import Footer from '../components/Footer'

const Courses = () => {
  return (
    <div>
      <Navbar />
      <div className='min-h-screen'>
        <Course />
      </div>
      <Footer />
    </div>
  )
}

export default Courses
