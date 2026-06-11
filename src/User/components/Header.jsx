import React, { useContext, useEffect, useState } from 'react'
import { FaInstagram } from "react-icons/fa6";
import { CiTwitter } from "react-icons/ci";
import { FaFacebook } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { IoMdMenu } from "react-icons/io";
import { serverURL } from '../../service/serverURL';
import { userProfileUpdateContext } from '../../context/ContextShare';

function Header() {
  const [show, setShow] = useState(false)

  const [dropDownStatus, setDropDownStatus] = useState(false)

  const [token, setToken] = useState("")

  const [userProfile, setUserProfile] = useState("")
  console.log(userProfile);

  // 
  const { userProfileUpdateStatus } = useContext(userProfileUpdateContext)

  const navigate = useNavigate()

  const handleLogout = () => {
    sessionStorage.removeItem("existingUser")
    sessionStorage.removeItem("token")
    navigate("/")
  }


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      setUserProfile(JSON.parse(sessionStorage.getItem("existingUser")).profile)
    }
  }, [userProfileUpdateStatus])
  // console.log(token);


  return (
    < >
<div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
  {/* Top Bar */}
  <div className="max-w-[1700px] mx-auto px-6 py-5 flex justify-between items-center">
    
    {/* Logo Left */}
    <div className="flex items-center gap-3">
      <img 
        style={{ width: "60px", height: "60px" }} 
        src="https://png.pngtree.com/png-vector/20230124/ourlarge/pngtree-flat-design-book-store-png-image_6571347.png" 
        alt="BookStore Logo" 
      />
    </div>

    {/* Center Title - Properly Centered */}
    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tighter">BOOK STORE</h1>
    </div>

    {/* Right Side */}
    <div className="hidden md:flex items-center gap-8">
      
      {/* Social Icons - Bigger Size */}
      <div className="flex items-center gap-6 text-gray-600">
        <FaInstagram className="text-3xl hover:text-pink-600 transition-all duration-200 hover:scale-110 cursor-pointer" />
        <CiTwitter className="text-3xl hover:text-blue-500 transition-all duration-200 hover:scale-110 cursor-pointer" />
        <FaFacebook className="text-3xl hover:text-blue-600 transition-all duration-200 hover:scale-110 cursor-pointer" />
      </div>

      {/* Login / Profile */}
      {!token ? (
        <Link to="/login">
          <button className="px-8 py-3 text-base font-semibold border border-gray-800 rounded-2xl hover:bg-gray-900 hover:text-white transition-all duration-300">
            Login
          </button>
        </Link>
      ) : (
        <div className="relative">
          <button 
            onClick={() => setDropDownStatus(!dropDownStatus)} 
            className="flex items-center gap-2 p-1 rounded-2xl hover:bg-gray-100 transition-all"
          >
            <img 
              style={{ width: '52px', height: '52px' }}
              className="rounded-2xl object-cover border border-gray-300"
              src={
                userProfile === "" 
                  ? "https://tse1.mm.bing.net/th/id/OIP.abQAhRCscD-CSUF_zMSA3AHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3"
                  : userProfile.startsWith("https") 
                    ? userProfile 
                    : `${serverURL}/upload/${userProfile}`
              } 
              alt="Profile" 
              referrerPolicy="no-referrer" 
            />
          </button>

          {dropDownStatus && (
            <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-2xl shadow-xl py-2 z-50">
              <Link to="/profile">
                <a className="block px-5 py-3 text-sm text-gray-700 hover:bg-gray-100 rounded-xl mx-1">Profile</a>
              </Link>
              <button 
                onClick={handleLogout} 
                className="block w-full text-left px-5 py-3 text-sm text-gray-700 hover:bg-gray-100 rounded-xl mx-1"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      )}
    </div>

    {/* Mobile Right Side */}
    <div className="md:hidden flex items-center gap-4">
      {!token ? (
        <Link to="/login">
          <button className="px-6 py-2.5 text-sm font-semibold border border-gray-800 rounded-xl hover:bg-gray-900 hover:text-white transition-all">
            Login
          </button>
        </Link>
      ) : (
        <div className="relative">
          <button onClick={() => setDropDownStatus(!dropDownStatus)}>
            <img 
              style={{ width: '48px', height: '48px' }}
              className="rounded-2xl object-cover border border-gray-300"
              src={
                userProfile === "" 
                  ? "https://tse1.mm.bing.net/th/id/OIP.abQAhRCscD-CSUF_zMSA3AHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3"
                  : userProfile.startsWith("https") 
                    ? userProfile 
                    : `${serverURL}/upload/${userProfile}`
              } 
              alt="Profile" 
            />
          </button>

          {dropDownStatus && (
            <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-2xl shadow-xl py-2">
              <Link to="/profile"><a className="block px-5 py-3 hover:bg-gray-100">Profile</a></Link>
              <button onClick={handleLogout} className="block w-full text-left px-5 py-3 hover:bg-gray-100">Sign out</button>
            </div>
          )}
        </div>
      )}

      <span onClick={() => setShow(!show)}>
        <IoMdMenu className="text-3xl text-gray-700 cursor-pointer" />
      </span>
    </div>
  </div>

{/* Navigation Bar */}
<nav className="bg-gray-900 border-t border-gray-700">
  <div className="max-w-[1700px] mx-auto px-6">
    <ul className={`md:flex justify-center items-center gap-12 py-5 text-gray-300 font-semibold ${show ? 'flex flex-col pb-6' : 'hidden'} md:flex`}>
      
      <Link 
        to="/" 
        className="hover:text-white transition-all duration-200 py-2 md:py-0 hover:underline underline-offset-8 decoration-violet-500"
      >
        Home
      </Link>
      
      <Link 
        to="/allbooks" 
        className="hover:text-white transition-all duration-200 py-2 md:py-0 hover:underline underline-offset-8 decoration-violet-500"
      >
        Books
      </Link>
      
      <Link 
        to="/careers" 
        className="hover:text-white transition-all duration-200 py-2 md:py-0 hover:underline underline-offset-8 decoration-violet-500"
      >
        Careers
      </Link>
      
      <Link 
        to="/contact" 
        className="hover:text-white transition-all duration-200 py-2 md:py-0 hover:underline underline-offset-8 decoration-violet-500"
      >
        Contact
      </Link>

    </ul>
  </div>
</nav></div> 
 </>
  )
}

export default Header
