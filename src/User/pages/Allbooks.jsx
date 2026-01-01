import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import Footer from '../../Common/components/Footer'
import { data, Link } from 'react-router-dom'
import { getAllUserBookApi } from '../../service/allApi'

function Allbooks() {

  const [token, setToken] = useState("")
  const [allBooks, setAllBooks] = useState([])
  // search
  const [searchKey, setSearchKey] = useState("")
  //  console.log(searchKey);
  const [tempArray, setTempArray] = useState([])

  const getAllBooks = async (token, searchKey) => {

    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    const result = await getAllUserBookApi(reqHeader, searchKey)
    console.log(result);
    setAllBooks(result.data)
    setTempArray(result.data)
  }

  const filter = (data) => {
    if (data == "No-Filter") {
      setAllBooks(tempArray)
    } else {
      setAllBooks(tempArray.filter((item) => item.category.toLowerCase() == data.toLowerCase()))
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token")
      setToken(tok)
      getAllBooks(tok, searchKey)
    }
  }, [searchKey])

  return (
    <>
      <Header />


      {token ?
        <>
          <h1 className='my-10 text-center text-3xl'>Collections</h1>
          <div className='md:grid grid-cols-3 mb-10 px-5'>
            <div></div>
            <div className="flex">
              <input onChange={(e) => setSearchKey(e.target.value)} className='bg-white p-2 w-full border border-gray-200' type="text" placeholder='Search by title..' />
              <button className='bg-blue-900 px-4 py-3 text-white hover:bg-blue-950'>Search</button>
            </div>
            <div></div>
          </div>


          <div className='md:grid grid-cols-[1fr_4fr] md:px-10 px-5'>
            <div>
              <h1 className='text-2xl font-medium my-4'>Filter</h1>
              <div onClick={() => filter("Romance")} className='flex my-2'>
                <input type="radio" name='filter' id='Romance' />
                <label htmlFor="Romance" className='ms-2'>Romance</label>
              </div>
              <div onClick={() => filter("Auto/Biography")} className='flex my-2'>
                <input type="radio" name='filter' id='Auto/Biography' />
                <label htmlFor="Auto/Biography" className='ms-2'>Auto/Biography</label>
              </div>
              <div onClick={() => filter("Self-help / Productivity")} className='flex my-2'>
                <input type="radio" name='filter' id='Self-help / Productivity' />
                <label htmlFor="Self-help / Productivity" className='ms-2'>Self-help / Productivity</label>
              </div>
              <div onClick={() => filter("Mystery/Thriller")} className='flex my-2'>
                <input type="radio" name='filter' id='Mystery' />
                <label htmlFor="Mystery" className='ms-2'>Mystery/Thriller</label>
              </div>
              <div onClick={() => filter("Fiction / Inspirational / Philosophy")} className='flex my-2'>
                <input type="radio" name='filter' id='Fiction / Inspirational / Philosophy' />
                <label htmlFor="Fiction / Inspirational / Philosophy" className='ms-2'>Fiction / Inspirational / Philosophy</label>
              </div>
              <div onClick={() => filter("Personal Finance / Behavioral Finance / Self-help")} className='flex my-2'>
                <input type="radio" name='filter' id='Personal Finance / Behavioral Finance' />
                <label htmlFor="Personal Finance / Behavioral Finance" className='ms-2'>Personal Finance / Behavioral Finance</label>
              </div>
              <div onClick={() => filter("Politics")} className='flex my-2'>
                <input type="radio" name='filter' id='Politics' />
                <label htmlFor="Politics" className='ms-2'>Politics</label>
              </div>
              <div onClick={() => filter("No-Filter")} className='flex my-2'>
                <input type="radio" name='filter' id='No-Filter' />
                <label htmlFor="No-Filter" className='ms-2'>No-Filter</label>
              </div>
            </div>


            <div className='md:grid grid-cols-4 mb-5 gap-3'>
              {
                allBooks.length > 0 ?
                  allBooks.map((item, index) => (
                    <div className="card p-3 shadow-lg bg-white" key={index} hidden={item?.status == "Pending" || item?.status == "Sold"}>
                      <img className='w-full object-fill h-80' src={item?.imgUrl} alt="" />
                      <div className='p-4 text-center'>
                        <p className='font-medium text-md'>{item?.title}</p>
                        <p className='font-bold text-lg text-blue-800'>{item?.author}</p>
                        <p className="text-xl font-bold text-orange-600">₹{item?.price}</p>
                        <Link to={`/viewbooks/${item?._id}`} ><button className='bg-blue-900 w-full p-2 text-white my-3 hover:bg-blue-950'>View Books</button></Link>
                      </div>
                    </div>
                  ))
                  :
                  <p className='text-lg text-red-500'>Loading....</p>
              }

            </div>

          </div>
        </>
        :
        <div>
          <h1 className='text-center text-2xl mt-5'>Please <Link to={"/login"} style={{ color: "red" }}>Login</Link>  To Explore More</h1>
        </div>
      }



      <Footer />
    </>
  )
}

export default Allbooks
