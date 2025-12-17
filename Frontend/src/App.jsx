import React from 'react'
import Home from './home/home.jsx'
import {Navigate, Route, Routes } from 'react-router-dom'
import Courses from './courses/Courses.jsx'
import Contact from './contact/Contact.jsx'
import AboutUs from './about us/AboutUs.jsx'
import { Toaster } from 'react-hot-toast';
import { useAuth } from './context/AuthProvider.jsx';
import Login from './components/Login.jsx';

function App() {

  const[authUser, setAuthUser]=useAuth();
  console.log(authUser);

  return (
    <>
   <div className="min-h-screen bg-base-100 dark:bg-slate-900">
     <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/course' element={authUser ? <Courses /> : <Navigate to="/login" />} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/about' element={<AboutUs/>} />  
      <Route path='/login' element={<Login openOnMount={true} />} />
    </Routes>
    <Toaster />
  </div>
    </>
  )
}

export default App
