import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../../Common/components/Footer'

function PaymentSuccess() {
    return (
        <>
            <Header />
            <div className='grid grid-cols-2 py-20 px-40 justify-center items-center '>
                <div>
                    <h1 className='text-6xl text-blue-700'>Congratulations</h1>
                    <p className='mt-10 mb-10'>Thankyou for shopping which bookstore.Hope you have a good time with us..</p>
                    <Link to={"/allbooks"} className='px-4 py-3 text-white bg-blue-600 hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600'>Explore more books</Link>
                </div>
                <div>
                    <img className='w-3/4 ms-30' src="https://i.pinimg.com/originals/4a/10/e3/4a10e39ee8325a06daf00881ac321b2f.gif" alt="" />
                </div>
            </div>
            <Footer />
        </>
    )
}

export default PaymentSuccess
