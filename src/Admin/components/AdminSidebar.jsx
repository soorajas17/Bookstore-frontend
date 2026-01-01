import React, { useContext, useEffect, useState } from 'react'
import { FaHome } from "react-icons/fa";
import { FaBook } from "react-icons/fa6";
import { FcGraduationCap } from "react-icons/fc";
import { IoMdSettings } from "react-icons/io";
import { useNavigate } from 'react-router-dom';
import { serverURL } from '../../service/serverURL';
import { adminProfileUpdateContext } from '../../context/ContextShare';

function AdminSidebar() {

  const [homeStatus, setHomeStatus] = useState(false)
  const [bookStatus, setBookStatus] = useState(false)
  const [careerStatus, setCareerStatus] = useState(false)
  const [settingStatus, setSettingStatus] = useState(false)
  const [userDetailes, setUserDetailes] = useState({
    profile: "",
    username: ""
  })
  console.log(userDetailes);

  // context
  const { adminProfileUpdateStatus } = useContext(adminProfileUpdateContext)

  const navigate = useNavigate()
  const filter = (data) => {
    if (data == "home") {
      navigate("/admin-home")
    } else if (data == "books") {
      navigate("/admin-books")
    }
    else if (data == "careers") {
      navigate("/admin-careers")
    }
    else if (data == "settings") {
      navigate("/admin-settings")
    } else {
      navigate("*")
    }
  }

  useEffect(() => {
    if (location.pathname == "/admin-home") {
      setHomeStatus(true)
    } else if (location.pathname == "/admin-books") {
      setBookStatus(true)
    } else if (location.pathname == "/admin-careers") {
      setCareerStatus(true)
    } else if (location.pathname == "/admin-settings") {
      setSettingStatus(true)
    }
  }, [])

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      let user = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetailes({ profile: user.profile, username: user.username })
    }
  }, [adminProfileUpdateStatus])

  return (
    <>
      <div className='bg-gray-200 w-full md:min-h-screen flex items-center flex-col'>
        <div className='my-10'>
          <img style={{ width: "170px", height: "170px", borderRadius: "50%" }}
            src={userDetailes?.profile == "" ? "https://i.pinimg.com/originals/f5/4e/4e/f54e4e57bd833c88d7e5e65135efd41f.jpg"
              : `${serverURL}/upload/${userDetailes.profile}`} alt="" />
        </div>
        <h1 className='text-2xl mb-10'>{userDetailes?.username}</h1>
        <div className='mb-10'>
          <div className="mb-4 flex" onClick={() => filter("home")}>
            <input type="radio" name='' id='home' checked={homeStatus} />
            <label htmlFor="home" className='flex ms-3'><FaHome className='me-2 mt-1' />Home</label>
          </div>
          <div className="mb-4 flex" onClick={() => filter("books")}>
            <input type="radio" name='' id='books' checked={bookStatus} />
            <label htmlFor="books" className='flex ms-3'><FaBook className='me-2 mt-1' />Books</label>
          </div>
          <div className="mb-4 flex" onClick={() => filter("careers")}>
            <input type="radio" name='' id='careers' checked={careerStatus} />
            <label htmlFor="careers" className='flex ms-3'><FcGraduationCap className='me-2 mt-1' />Careers</label>
          </div>
          <div className="mb-4 flex" onClick={() => filter("settings")}>
            <input type="radio" name='' id='settings' checked={settingStatus} />
            <label htmlFor="settings" className='flex ms-3'><IoMdSettings className='me-2 mt-1' />Settings</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminSidebar
