import React, { useEffect, useState } from 'react'
import Header from '../../User/components/Header'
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

      <div className="w-full">

        {/* Hero Section */}
        <div className="relative h-screen flex items-center justify-center overflow-hidden">

          <img
            className="absolute inset-0 w-full h-full object-cover scale-105"
            src="https://c1.wallpaperflare.com/preview/127/366/443/library-book-bookshelf-read.jpg"
            alt="Book Store"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/70 to-black/80"></div>


          <div className="absolute top-32 left-20 w-96 h-96 bg-violet-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-32 right-20 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

            <div className="inline-block mb-6 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
              <p className="text-white/80 text-sm tracking-widest font-medium">
                ✨ CURATED WITH LOVE
              </p>
            </div>


            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white leading-none tracking-tighter mb-6">
              Wonderful Gifts
            </h1>

            <p className="text-xl md:text-4xl text-white/90 max-w-4xl mx-auto leading-relaxed">
              Give your family and friends a book -
              the most thoughtful gift of all.
            </p>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/70 flex flex-col items-center">
            <p className="text-xs tracking-widest mb-2">DISCOVER MORE</p>
            <div className="border border-white/40 rounded-full h-12 w-6 flex justify-center pt-2">
              <div className="w-1 h-3 bg-white rounded-full animate-bounce"></div>
            </div>
          </div>

        </div>

        {/* New Arrivals Section */}
        <div className="py-20 bg-gradient-to-b from-white to-gray-50">
          <div className="text-center mb-12">
            <h3 className="text-violet-600 font-semibold tracking-widest text-xl">NEW ARRIVALS</h3>
            <h2 className="text-5xl font-bold text-gray-900 mt-4">Explore Our Latest Collection</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 px-6 md:px-10 max-w-[1700px] mx-auto">
            {allHomeBooks.length > 0 ? (
              allHomeBooks.map((item, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-[30px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-2 flex flex-col"
                >

                  <div className="relative bg-gray-50 h-[420px] flex items-center justify-center overflow-hidden">

                    <img
                      className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-700"
                      src={item?.imgUrl}
                      alt={item?.title}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>

                    <div className="absolute top-4 left-4 bg-violet-300 text-violet-700 text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
                      New
                    </div>

                  </div>

                  <div className="p-6 flex flex-col flex-grow text-center">

                    <p className="font-bold text-xl text-gray-800 line-clamp-2 min-h-[60px] leading-snug group-hover:text-violet-700 transition-colors">
                      {item?.title}
                    </p>

                    <div className="mt-auto pt-5 flex items-center justify-between">

                      <p className="text-3xl font-black text-orange-500">
                        ₹{item?.price}
                      </p>

                      <button className="bg-gray-100 hover:bg-violet-600 hover:text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300">
                        View
                      </button>

                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-2xl col-span-full py-16">Loading Books...</p>
            )}
          </div>

          <div className="text-center mt-16">
            <Link to="/allbooks">
              <button className="bg-gray-900 hover:bg-black text-white px-12 py-5 rounded-2xl text-xl font-semibold transition-all duration-300 hover:scale-105">
                Explore More Books
              </button>
            </Link>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="py-20 bg-gradient-to-br from-gray-900 to-zinc-900 text-white">
          <div className="max-w-[1700px] mx-auto px-6 md:px-10">

            <div className="text-center mb-16">
              <h4 className="text-violet-400 font-semibold text-xl mb-3">
                WHY CHOOSE US
              </h4>

              <h2 className="text-5xl font-bold mb-6">
                Your Ultimate Online Bookstore
              </h2>

              <p className="text-gray-300 max-w-2xl mx-auto text-lg">
                Discover thousands of books across multiple categories with a smooth
                shopping experience and fast delivery.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-xl">
                <div className="text-5xl mb-5">📚</div>
                <h3 className="text-2xl font-semibold mb-4">
                  Huge Collection
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Explore thousands of books from fiction, science, biography,
                  self-help, manga, and more.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-xl">
                <div className="text-5xl mb-5">⚡</div>
                <h3 className="text-2xl font-semibold mb-4">
                  Fast Delivery
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Get your favorite books delivered quickly and safely to your doorstep.
                </p>
              </div>


              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-xl">
                <div className="text-5xl mb-5">🔒</div>
                <h3 className="text-2xl font-semibold mb-4">
                  Secure Payments
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Enjoy safe and reliable payment methods with a seamless checkout
                  experience.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-xl">
                <div className="text-5xl mb-5">⭐</div>
                <h3 className="text-2xl font-semibold mb-4">
                  Trusted by Readers
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Loved by book enthusiasts for our quality collection and excellent
                  customer experience.
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Testimonials  */}
        <div className="py-20 bg-gray-50">
          <div className="text-center mb-16">
            <h3 className="text-violet-600 font-semibold tracking-widest text-xl">TESTIMONIALS</h3>
            <h2 className="text-5xl font-bold text-gray-900 mt-4">What Our Readers Say</h2>
          </div>

          <div className="max-w-[1700px] mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-8">


            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <img className="w-20 h-20 rounded-full object-cover border-4 border-violet-100"
                src="https://media.istockphoto.com/id/1587604256/photo/portrait-lawyer-and-black-woman-with-tablet-smile-and-happy-in-office-workplace-african.jpg?s=612x612&w=0&k=20&c=n9yulMNKdIYIQC-Qns8agFj6GBDbiKyPRruaUTh4MKs="
                alt="" />
              <p className="mt-6 text-gray-700 italic text-lg leading-relaxed">
                "The best bookstore experience I've ever had. The collection is amazing and delivery was super fast!"
              </p>
              <p className="mt-6 font-semibold text-lg">Treesa Joseph</p>
              <p className="text-gray-500 text-sm">New York, USA</p>
            </div>


            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <img className="w-20 h-20 rounded-full object-cover border-4 border-violet-100"
                src="https://randomuser.me/api/portraits/men/32.jpg" alt="" />
              <p className="mt-6 text-gray-700 italic text-lg leading-relaxed">
                "Found rare books that I couldn't find anywhere else. The quality and service are outstanding."
              </p>
              <p className="mt-6 font-semibold text-lg">Michael Reynolds</p>
              <p className="text-gray-500 text-sm">Chicago, USA</p>
            </div>


            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <img className="w-20 h-20 rounded-full object-cover border-4 border-violet-100"
                src="https://randomuser.me/api/portraits/women/45.jpg" alt="" />
              <p className="mt-6 text-gray-700 italic text-lg leading-relaxed">
                "My go-to place for gifting books. Beautiful packaging and great recommendations."
              </p>
              <p className="mt-6 font-semibold text-lg">Sophia Martinez</p>
              <p className="text-gray-500 text-sm">Toronto, Canada</p>
            </div>


            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <img className="w-20 h-20 rounded-full object-cover border-4 border-violet-100"
                src="https://randomuser.me/api/portraits/men/67.jpg" alt="" />
              <p className="mt-6 text-gray-700 italic text-lg leading-relaxed">
                "Huge variety of books at reasonable prices. The website is very user friendly."
              </p>
              <p className="mt-6 font-semibold text-lg">Ethan Brooks</p>
              <p className="text-gray-500 text-sm">Melbourne, Australia</p>
            </div>

          </div>
        </div>

      </div>


      <Footer />

    </>
  )
}

export default Landingpage
