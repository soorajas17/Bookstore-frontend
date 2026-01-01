import { Route, Routes } from 'react-router-dom'
import './App.css'
import Landingpage from './Common/pages/Landingpage'
import Auth from './Common/pages/Auth'
import PageNotFound from './Common/pages/PageNotFound'
import Allbooks from './User/pages/Allbooks'
import Careers from './User/pages/Careers'
import Contact from './User/pages/Contact'
import Profile from './User/pages/Profile'
import Viewbook from './User/pages/Viewbook'
import Preloader from './Common/components/Preloader'
import { useEffect, useState } from 'react'
import AdminHome from './Admin/pages/AdminHome'
import AdminCareers from './Admin/pages/AdminCareers'
import AdminSettings from './Admin/pages/AdminSettings'
import AdminBooks from './Admin/pages/AdminBooks'
import { ToastContainer } from 'react-toastify';
import PaymentSuccess from './User/pages/PaymentSuccess'
import PaymentError from './User/pages/PaymentError'

function App() {

  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(true)
    }, 6000);
  })

  return (
    <>
      <Routes>
        {/* common */}
        <Route path='/' element={isLoading ? <Landingpage /> : <Preloader />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        <Route path='*' element={<PageNotFound />} />

        {/* user */}
        <Route path='/allbooks' element={<Allbooks />} />
        <Route path='/careers' element={<Careers />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/viewbooks/:id' element={<Viewbook />} />
        <Route path='/payment-success' element={<PaymentSuccess />} />
        <Route path='/payment-error' element={<PaymentError/>} />

        {/* admin */}
        <Route path='/admin-books' element={<AdminBooks />} />
        <Route path='/admin-settings' element={<AdminSettings />} />
        <Route path='/admin-careers' element={<AdminCareers />} />
        <Route path='/admin-home' element={<AdminHome />} />

      </Routes>

      <ToastContainer position="top-center"
        autoClose={5000} theme="colored" />
    </>
  )
}

export default App
