import React from 'react'
import { useNavigate } from 'react-router-dom'

function AdminHeader() {
    const navigate = useNavigate()
    const handleLogout = () => {
        sessionStorage.removeItem("existingUser")
        sessionStorage.removeItem("token")
        navigate("/")
    }
    return (
        <>
            <nav className="px-5 py-3 flex  items-center">
                <div className='flex items-center'>
                    <img style={{ width: "60px", height: "60px" }} src="https://png.pngtree.com/png-vector/20230124/ourlarge/pngtree-flat-design-book-store-png-image_6571347.png" alt="" />
                    <h1 className='text-xl flex ms-5 font-bold'>BOOK STORE</h1>
                </div>
                <div className='ms-auto'>
                    <button onClick={handleLogout} type='button' className='border rounded px-4 py-3'>Logout</button>
                </div>
            </nav>

            <div className='bg-gray-900 p-2 w-full text-center text-white'>
                <p>Welcome Admin Your all set to manage and monitor the system. Lets get to work!</p>
            </div>

        </>
    )
}

export default AdminHeader
