import React from 'react'
import Header from '../components/Header'
import Footer from '../../Common/components/Footer'
import { Link } from 'react-router-dom'

function PaymentError() {
  return (
    <>
        <Header />
    <div className='grid grid-cols-2 py-20 px-40 justify-center items-center '>
        <div>
            <h1 className='text-5xl text-red-700'>Sorry ! your payment is unsuccessfull...</h1>
            <p className='mt-10 mb-10'>We apologize for the inconvience caused and appreciete your visit to BookStore.. </p>
            <Link to={"/allbooks"} className='px-4 py-3 text-white bg-red-600 hover:border hover:border-red-600 hover:bg-white hover:text-red-600'>Explore more books</Link>
        </div>
        <div>
            <img className='w-3/4 ms-30' src="https://media.lordicon.com/icons/wired/lineal/25-error-cross.gif" alt="" />
        </div>
    </div>
    <Footer />

    </>
  )
}

export default PaymentError
