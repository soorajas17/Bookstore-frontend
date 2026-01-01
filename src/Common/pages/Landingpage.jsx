import React, { useEffect, useState } from 'react'
import Header from '../../User/components/Header'
import { FaSearch } from "react-icons/fa";
import Footer from '../components/Footer';
import { getHomeBooksApi } from '../../service/allApi';
import { Link } from 'react-router-dom';

function Landingpage() {

  const [allHomeBooks, setAllHomeBooks] = useState([])

  const getHomeBooks = async () => {
    const result = await getHomeBooksApi()
    console.log(result);
    setAllHomeBooks(result.data)
  }

  console.log(allHomeBooks);

  useEffect(() => {
    getHomeBooks()
  }, [])

  return (
    <>
      <Header />

      <div className='w-full relative h-[90vh]'>
        <img className='h-full w-full object-cover' src="https://c1.wallpaperflare.com/preview/127/366/443/library-book-bookshelf-read.jpg" alt="" />
        <div className='items-center justify-center absolute inset-0 flex flex-col text-center text-white bg-black/40' >
          <h1 className='text-6xl font-bold '>Wonderful Gifts</h1>
          <p className='text-xl mb-3 '>Give your family and friends a book</p>
          <div className='relative w-full max-w-[500px]'>
            <input className='border rounded-3xl px-5 text-black py-2 pr-12 bg-white shadow w-full ' type="text" placeholder='Search books' />
            <FaSearch className='absolute right-4 text-black top-1/2 -translate-y-1/2 ' />
          </div>
        </div>
      </div>
      {/* card */}
      <div className='text-center py-10'>
        <h3 className='text-xl font-semibold'>NEW ARRIVALS</h3>
        <h2 className='text-3xl font-bold mt-3 '>Explore Our Latest Collcetion</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2  md:grid-cols-4 pt-10 px-10  gap-6 '>
          {allHomeBooks.length > 0 ?
            allHomeBooks.map((item, index) => (
              <div key={index} className="card  shadow-lg bg-white p-3 ">
                <img className='w-full object-fill h-99' src={item?.imgUrl} alt="" />
                <div className='p-4 text-center'>
                  <p className='font-medium text-lg'>{item?.title}</p>
                  <p className="text-xl font-bold text-orange-600">₹{item?.price}</p>
                </div>
              </div>
            ))
            :
            <p className='text-lg'>Loading....</p>}
        </div>

        <div className='text-center pt-10'>
          <Link to={"/allbooks"}><button className='bg-blue-800 py-2 px-2 text-white'>Explore More</button> </Link>
        </div>

      </div>
      {/* featured */}
      <div className="py-16 px-10">
        <div className="grid grid-cols-2  md:grid-cols-2 gap-10 items-center ">
          <div >
            <h4 className='text-center font-semibold text-xl'>FEATURED AUTHORS</h4>
            <h2 className='text-center text-3xl md:text-3xl font-bold mb-6 mt-1 '>Captivates with every word</h2>
            <p className='text-justify text-gray-700  leading-relaxed'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto unde minima vitae odit consectetur, facilis saepe porro quibusdam molestias voluptate, quas vero, magnam ipsam maxime ipsum accusamus. Corrupti, non ex. <br />Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem nesciunt laudantium accusantium nemo deleniti ex aperiam in vero, architecto, recusandae nisi. Distinctio eveniet molestias eum reiciendis excepturi consequatur optio ipsam.
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto unde minima vitae odit consectetur, facilis saepe porro quibusdam molestias voluptate, quas vero, magnam ipsam maxime ipsum accusamus. Corrupti, non ex. <br />Lorem ipsum dolor sit, amet consectetur adipisicing elit. Exercitationem nesciunt laudantium accusantium nemo deleniti ex aperiam in vero, architecto, recusandae nisi. Distinctio eveniet molestias eum reiciendis excepturi consequatur optio ipsam.
              Quos tenetur corrupti perferendis, perspiciatis laborum necessitatibus voluptatum commodi ab iusto accusantium vel excepturur, sit.
            </p>
          </div>
          <div >
            <img className='w-full h-full object-cover ' src="https://media.istockphoto.com/id/1399565382/photo/young-happy-mixed-race-businessman-standing-with-his-arms-crossed-working-alone-in-an-office.jpg?s=612x612&w=0&k=20&c=buXwOYjA_tjt2O3-kcSKqkTp2lxKWJJ_Ttx2PhYe3VM=" alt="" />
          </div>
        </div>
      </div>
      {/* testimonials */}
      <div className="text-center py-6 bg-gray-50 mb-10">
        <h3 className='text-xl font-semibold'>Testimonials</h3>
        <h2 className='text-3xl font-bold mt-3 '>See What Others Are Saying</h2>
        <div className='flex flex-col items-center'>
          <img className='rounded-full w-30 h-30 object-cover mt-4 ' src="https://media.istockphoto.com/id/1587604256/photo/portrait-lawyer-and-black-woman-with-tablet-smile-and-happy-in-office-workplace-african.jpg?s=612x612&w=0&k=20&c=n9yulMNKdIYIQC-Qns8agFj6GBDbiKyPRruaUTh4MKs=" alt="" />
          <p className='mt-4 font-semibold text-lg'>Treesa Joseph</p>
        </div>
        <div className='mt-6 px-50  text-gray-700 leading-relaxed text-center'>
          <p className="mt-4 text-justify">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nam excepturi veritatis libero, voluptates neque officia illum molestiae natus, inventore, molestias voluptas iste accusamus expedita a itaque. Quo molestias numquam architecto.
            Nesciunt excepturi quia voluptate temporibus quam, itaque omnis delectus unde nemo beatae eum rem quos. Placeat, sit? Distinctio at modi ipsam praesentium impedit, placeat quam ullam provident, quis nesciunt repellendus.</p>
        </div>

      </div>

      <Footer />

    </>
  )
}

export default Landingpage
