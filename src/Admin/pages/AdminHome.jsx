import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { FaBook, FaUsers, FaUserSecret } from 'react-icons/fa6'
import { getAllApplicationApi, getAllBooksApi, getAllUsersApi } from '../../service/allApi'

function AdminHome() {

  const [noOfUsers, setNoOfUsers] = useState("")
  const [noOfBooks, setNoOfBooks] = useState("")
  const [noOfApps, setNoOfApps] = useState("")

  console.log(noOfUsers, noOfBooks, noOfApps);

  const getDetailes = async () => {
    const result1 = await getAllBooksApi()
    setNoOfBooks(result1.data.length)

    const result2 = await getAllUsersApi()
    setNoOfUsers(result2.data.length)

    const result3 = await getAllApplicationApi()
    setNoOfApps(result3.data.length)
  }

  useEffect(() => {
    getDetailes()
  }, [])

  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>
        <div className='p-4'>
          <div className='md:grid grid-cols-3 text-white'>
            <div className='px-5'>
              <div className='grid grid-cols-[1fr_3fr] bg-blue-700 rounded p-4'>
                <div className='flex justify-center items-center'><FaBook className='text-3xl' /></div>
                <div>
                  <h1 className='text-xl font-bold'>Total number of books</h1>
                  <h1 className='text-lg'>{noOfBooks}+</h1>
                </div>
              </div>
            </div>
            <div className='px-5'>
              <div className='grid grid-cols-[1fr_3fr] bg-green-700 rounded p-4'>
                <div className='flex justify-center items-center'><FaUsers className='text-3xl' /></div>
                <div>
                  <h1 className='text-xl font-bold'>Total number of users</h1>
                  <h1 className='text-lg'>{noOfUsers}+</h1>
                </div>
              </div>
            </div>
            <div className='px-5'>
              <div className='grid grid-cols-[1fr_3fr] bg-yellow-700 rounded p-4'>
                <div className='flex justify-center items-center'><FaUserSecret className='text-3xl' /></div>
                <div>
                  <h1 className='text-xl font-bold'>Total number of request</h1>
                  <h1 className='text-lg'>{noOfApps}+</h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default AdminHome
