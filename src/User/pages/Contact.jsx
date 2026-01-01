import React from 'react'
import Header from '../components/Header'
import { CiLocationOn } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import Footer from '../../Common/components/Footer';

function Contact() {
  return (
    <>
      <Header />

      <div className='md:grid grid-cols-[1fr_4fr_1fr] my-10'>
        <div></div>
        <div className='py-5'>
          <h1 className='text-center text-3xl'>Contact</h1>
          <p className='text-justify mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit sed perferendis aut iusto quos, hic voluptates exercitationem placeat consequatur consectetur accusantium veniam nam ratione dolores commodi officia nobis doloribus voluptate?
            Voluptate laborum debitis voluptatem aliquam! Neque iure laboriosam quam. Deleniti dicta aliquam facilis ab alias corporis ullam, minus rem labore inventore pariatur quasi earum, officiis, repellat neque voluptate enim recusandae!</p>
          <div className=' my-10'>
            <div className=' flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8 mt-10'>
              <p className='flex items-center gap-2'><CiLocationOn className='text-xl' />123,Main steel</p>
              <p className='flex items-center gap-2'><FaPhoneAlt className='text-xl' />+8590355894</p>
              <p className='flex items-center gap-2'><MdEmail className='text-xl' />Booktore@gmail.com</p>
            </div>
          </div>
          <div className='md:grid grid-cols-2 '>
            <div className=' bg-gray-400 p-5'>
              <h2 className='text-center mb-2 font-medium text-lg'>Send me message</h2>
              <div className='flex flex-col'>
                <input className='p-2 mb-2 bg-white rounded' type="text" placeholder='Name' />
                <input className='p-2  mb-2 bg-white rounded' type="email" placeholder='Email id' />
                <textarea className='p-2  mb-3 bg-white rounded resize-none h-32' placeholder='Message' />
                <button className='bg-gray-900 py-2 rounded text-white'>Send</button>
              </div>
            </div>
            <div className='px-4 w-full h-full '>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d378907.5393356316!2d76.60424202432152!3d9.846563199589292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c8e94a07a07%3A0x49921cdfae82660!2sKakkanad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1756449368914!5m2!1sen!2sin"
                width="100%" height="100%" style={{ border: "0" }} allowFullscreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>
        </div>
        <div>

        </div>

      </div>


      <Footer />






    </>
  )
}

export default Contact
