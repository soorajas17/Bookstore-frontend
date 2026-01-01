import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { IoEye } from "react-icons/io5";
import { FaBackward } from "react-icons/fa6";
import { MdCancel } from "react-icons/md";
import { FaCameraRetro } from "react-icons/fa";
import { Link, useParams } from 'react-router-dom';
import { getASpecificBookApi, makePaymentApi } from '../../service/allApi';
import { serverURL } from '../../service/serverURL';


function Viewbook() {

  const [modalStatus, setModalStatus] = useState(false)
  const [viewBook, setViewBook] = useState({})
  const [token, setToken] = useState("");

  const { id } = useParams()
  console.log(id);

  const getASpecificBook = async (id) => {
    const result = await getASpecificBookApi(id)
    // console.log(result);
    setViewBook(result.data)

  }

  // makePayment
  const makePayment = async () => {
    console.log(viewBook);
    // reqBody
    const reqBody = {
      bookDetailes: viewBook
    }
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }

    const result = await makePaymentApi(reqBody, reqHeader)
    console.log(result);

    // const sessionId = result.data.sessionId
    // console.log(sessionId);

    const sessionURL=result.data.sessionURL
    console.log(sessionURL);

    if(sessionURL){
      window.location.href=sessionURL
    }else{
      alert("Something went wrong...")
    }

  }

  useEffect(() => {
    getASpecificBook(id)
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
  }, [])


  return (
    <>
      <Header />

      <div className='md:p-20 p-5'>
        <div className="shadow w-full md:p-10 p-5 ">
          <div className='flex justify-end'>
            <IoEye onClick={() => setModalStatus(true)} className='text-gray-500' />
          </div>
          <div className='md:grid grid-cols-[1fr_3fr] w-full'>
            <div>
              <img className='w-full h-full' src={viewBook?.imgUrl} alt="" />
            </div>

            <div className='px-4'>
              <h1 className='text-center font-medium text-2xl'>{viewBook?.title}</h1>
              <p className='text-blue-500 text-center'>{viewBook?.author}</p>
              <div className='md:flex justify-between mt-10'>
                <p className='mt-3 md:mt-0'>Publisher:{viewBook?.publisher}</p>
                <p className='mt-3 md:mt-0'>Language:{viewBook?.languages}</p>
                <p className='mt-3 md:mt-0'>No. of pages:{viewBook?.noofpages}</p>
              </div>
              <div className='md:flex justify-between mt-5'>
                <p className='mt-3 md:mt-0'>Seller Mail:{viewBook?.userMail}</p>
                <p className='mt-3 md:mt-0'>Real Price:₹{viewBook?.price}</p>
                <p className='mt-3 md:mt-0'>ISBN:{viewBook?.isbn}</p>
              </div>
              <p className='text-justify mt-10'>
                {viewBook?.abstract}
              </p>
              <div className='mt-10 flex justify-end'>
                <Link to={"/allbooks"} > <button className='flex px-8 py-3 bg-blue-800 rounded text-white hover:bg-white hover:text-blue-800 hover:border hover:border-blue-800'>
                  <FaBackward className='me-2 mt-1' /> Back</button></Link>
                <button onClick={makePayment} className='px-4 py-3 bg-green-800 rounded text-white hover:bg-white hover:text-green-800 hover:border hover:border-green-800 ms-5'>Buy ₹ {viewBook?.dprice}</button>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/*------------ */}

      {modalStatus && <div>
        <div id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto  overflow-y-auto bg-transparent backdrop:bg-transparent">
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></div>

          <div tabindex="0" class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div class="relative transform overflow-hidden rounded-lg bg-gray-800 text-left shadow-xl outline -outline-offset-1 outline-white/10 transition-all ">
              <div class="bg-gray-800 flex justify-between text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h1 >Book Store</h1>
                <MdCancel onClick={() => setModalStatus(false)} />
              </div>
              <div className='p-4'>
                <h1 className='text-blue-400 flex mb-4 '><FaCameraRetro className='mt-1 me-4' />Camera click of the book in the hand of the seller</h1>
              </div>
              <div className='flex p-4'>
                {viewBook?.uploadImages?.map((item, index) => (

                  <img key={index} className='mx-2' style={{ width: "200px", height: "200px" }} src={`${serverURL}/upload/${item.filename}`} alt="" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>}

    </>
  )
}

export default Viewbook
