import React, { useEffect, useState } from 'react'
import AdminSidebar from '../components/AdminSidebar'
import AdminHeader from '../components/AdminHeader'
import { approveBookApi, getAllBooksApi, getAllUsersApi } from '../../service/allApi'

function AdminBooks() {
  const [booklistStatus, setBookListStatus] = useState(true)
  const [userlistStatus, setUserListStatus] = useState(false)
  const [allBooks, setAllBooks] = useState([])
  const [isBookApproved, setIsBookApproved] = useState(false)
  const [userData, setUserData] = useState([])

  const getAllBooks = async () => {
    const result = await getAllBooksApi()
    console.log(result);
    setAllBooks(result.data)
  }
  // console.log(allBooks);

  // approve book
  const approveBook = async (id) => {
    const result = await approveBookApi(id)
    console.log(result);
    if (result.status == 200) {
      setIsBookApproved(!isBookApproved)
    }
  }

  // get users
  const getAllUsers = async (token) => {
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUsersApi(reqHeader)
    console.log(result);
    if (result.status == 200) {
      setUserData(result.data)
    }
  }
  console.log(userData);

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const token = sessionStorage.getItem("token")
      if (booklistStatus == true) {
        getAllBooks()
      } else if (userlistStatus == true) {
        getAllUsers(token)
      } else {
        console.log(`Something went wrong`);
      }
    }
  }, [isBookApproved, userlistStatus])


  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>
        <div>
          <h1 className='text-center text-3xl my-4 font-semibold'>All Books</h1>
          <div className='text-xl items-center justify-center flex my-10'>
            <button onClick={() => { setBookListStatus(true); setUserListStatus(false) }} className={booklistStatus ? `px-4 py-3 border-gray-300 text-blue-500 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300 `}>BookList</button>
            <button onClick={() => { setBookListStatus(false); setUserListStatus(true) }} className={userlistStatus ? `px-4 py-3 border-gray-300 text-blue-500 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300 `}>Users</button>
          </div>

          {booklistStatus &&
            <div className='md:grid grid-cols-4'>
              {allBooks?.length > 0 ?
                allBooks.map((item, index) => (
                  <div className='p-3 ' key={index}>
                    <div className="p-3 shadow-lg">
                      <img style={{ width: "100%", height: "300px" }} src={item.imgUrl} alt="" />
                      <div className='flex justify-center flex-col items-center my-3 font-semibold'>

                        <h1 className='font-bold text-red-500'>{item.title}</h1>
                        <p>{item.author}</p>
                        {item?.status == "Pending" && <button type='button' onClick={() => approveBook(item?._id)} className='bg-green-600 w-full p-2 text-white mt-2 hover:bg-green-900'>Approved</button>}

                        {item?.status == "Approved" && <div className='flex w-full justify-end'>
                          <img style={{ width: "full", height: "60px" }} src="https://static.vecteezy.com/system/resources/previews/011/858/556/original/green-check-mark-icon-with-circle-tick-box-check-list-circle-frame-checkbox-symbol-sign-png.png" alt="" />
                        </div>}
                      </div>
                    </div>
                  </div>
                ))
                :
                <div className='flex flex-col items-center justify-center '>
                  <img className='w-52' src="https://media.istockphoto.com/id/1415279435/vector/vector-no-books-or-reading-sign-on-white-background.jpg?s=612x612&w=0&k=20&c=Spru3oZp8rh0jYJ0QmUfBP8jqWtlXsf3FmGM2-EwSlY=" alt="" />
                  <p className='text-2xl text-red-600 font-bold'>No Books Added..</p>
                </div>
              }
            </div>
          }

          {userlistStatus &&
            <div className='p-4'>
              <div className='md:grid grid-cols-3'>
                {userData?.length > 0 ?
                  userData?.map((item, index) => (
                    <div key={index} className="px-5 my-2">
                      <div className=' bg-gray-400 p-4 rounded'>
                        <p className='mb-3 text-red-500 font-semibold'>{item?._id}</p>
                        <div className='flex  items-center gap-3'>
                          <img style={{ width: "full", height: "60px" }} src="https://www.pngmart.com/files/23/Profile-PNG-Photo.png" alt="" />
                          <div>
                            <h1 className="font-semibold text-blue-700 ">{item?.username}</h1>
                            <p>{item?.email}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                  :
                  <div className='flex flex-col items-center justify-center '>
                    <img className='w-52' src="https://media.istockphoto.com/id/1415279435/vector/vector-no-books-or-reading-sign-on-white-background.jpg?s=612x612&w=0&k=20&c=Spru3oZp8rh0jYJ0QmUfBP8jqWtlXsf3FmGM2-EwSlY=" alt="" />
                    <p className='text-2xl text-red-600 font-bold'>No Books Added..</p>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div >
    </>
  )
}

export default AdminBooks
