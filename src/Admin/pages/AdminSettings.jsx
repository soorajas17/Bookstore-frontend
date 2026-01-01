import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { serverURL } from '../../service/serverURL'
import { editProfileApi } from '../../service/allApi'
import { toast } from 'react-toastify'
import { adminProfileUpdateContext } from '../../context/ContextShare'

function AdminSettings() {

  const [adminDetailes, setAdminDetailes] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    profile: ""
  })
  // console.log(adminDetailes);

  const [existingProfile, setExistingProfile] = useState("")
  const [token, setToken] = useState("")
  const [preview, setPreview] = useState("")

  // context
  const {setAdminProfileUpdateStatus}=useContext(adminProfileUpdateContext)

  const handleUpload = (e) => {
    setAdminDetailes({ ...adminDetailes, profile: e.target.files[0] });
    if (e.target.value != "") {
      const url = URL.createObjectURL(e.target.files[0])
      console.log(url);
      setPreview(url)
    }
  }

  // reset
  const handleReset = () => {
    let user = JSON.parse(sessionStorage.getItem("existingUser"))
    setAdminDetailes({ ...adminDetailes, username: user.username, password: user.password, confirmPassword: user.password })
    setExistingProfile(user.profile)
    setPreview("")
  }

  // submit
  const handleSubmit = async () => {
    const { username, password, confirmPassword } = adminDetailes
    if (!username || !password || !confirmPassword) {
      alert("Please fill form completely...")
    } else {
      if (password != confirmPassword) {
        alert("Password must match")
      } else {
        // reqHeader
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }
        if (preview) {
          const reqBody = new FormData()
          for (let key in adminDetailes) {
            if (key != "confirmPassword") {
              reqBody.append(key, adminDetailes[key])
            }
          }
          const result = await editProfileApi(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Profile updated successfully")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)
          } else {
            toast.error("Something went wrong")
          }
        } else {
          const result = await editProfileApi({ username, password, profile: existingProfile }, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Profile updated successfully")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)
          } else {
            toast.error("Something went wrong")
          }
        }
      }
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const tok = sessionStorage.getItem("token")
      setToken(tok)
      let user = JSON.parse(sessionStorage.getItem("existingUser"))
      setAdminDetailes({ ...adminDetailes, username: user.username, password: user.password, confirmPassword: user.password })
      setExistingProfile(user.profile)
    }
  }, [])


  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>

        <div className="p-4">
          <h1 className="text-2xl text-center font-extrabold">Settings</h1>
          <div className='my-10  p-6  w-full max-w-md mx-auto flex flex-col justify-center items-center bg-gray-300 rounded'>
            <label htmlFor="editUserProfile">
              <input onChange={(e) => handleUpload(e)} type="file" style={{ display: 'none' }} id='editUserProfile' />

              {existingProfile == "" ?
                <img className='w-32 mb-4' style={{ width: "150px", height: "150px", borderRadius: "50%" }}
                  src={preview ? preview : "https://cdn-icons-png.flaticon.com/512/6659/6659446.png"}
                  alt="" />
                :
                <img className='w-32 mb-4' style={{ width: "150px", height: "150px", borderRadius: "50%" }}
                  src={preview ? preview : `${serverURL}/upload/${existingProfile}`}
                  alt="" />}

            </label>
            <div className='flex flex-col w-full'>
              <input value={adminDetailes?.username} onChange={(e) => setAdminDetailes({ ...adminDetailes, username: e.target.value })} type="text" className='w-full p-2 my-2 bg-white rounded' placeholder='Username' />
              <input value={adminDetailes?.password} onChange={(e) => setAdminDetailes({ ...adminDetailes, password: e.target.value })} type="text" className='w-full p-2 my-2 bg-white rounded' placeholder='Password' />
              <input value={adminDetailes?.confirmPassword} onChange={(e) => setAdminDetailes({ ...adminDetailes, confirmPassword: e.target.value })} type="text" className='w-full p-2 my-2 bg-white rounded' placeholder='Confirm password' />
              <div className='flex justify-center gap-2 my-2'>
                <button type='button' onClick={handleReset} className='py-2 px-19 text-white bg-amber-600 rounded'>Reset</button>
                <button type='button' onClick={handleSubmit} className='py-2 px-19 text-white bg-green-600 rounded'>Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminSettings
