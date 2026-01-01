import React, { useContext, useEffect, useState } from 'react'
import { ImCancelCircle } from 'react-icons/im'
import { RiEdit2Fill } from 'react-icons/ri'
import { serverURL } from '../../service/serverURL'
import { editProfileApi } from '../../service/allApi'
import { toast } from 'react-toastify'
import { userProfileUpdateContext } from '../../context/ContextShare'

function Editprofile() {
  const [offCanvas, setOffCanvas] = useState(false)
  const [token, setToken] = useState("")
  const [existingProfile, setExistingProfile] = useState("")
  const [preview, setPreview] = useState("")
  const [userDetailes, setUserDetailes] = useState({
    username: "",
    bio: "",
    profile: "",
    password: "",
    confirmPassword: "",
  })

  const { setUserProfileUpdateStatus } = useContext(userProfileUpdateContext)

  console.log(userDetailes);
  console.log(existingProfile);

  const handleUpload = (e) => {
    setUserDetailes({ ...userDetailes, profile: e.target.files[0] })
    if (e.target.files[0] !== "") {
      const url = URL.createObjectURL(e.target.files[0])
      setPreview(url)
    }
  }

  const handleReset = () => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetailes({
        ...userDetailes,
        username: user.username,
        bio: user.bio,
        password: user.password,
        confirmPassword: user.password
      })
      setExistingProfile(user.profile)
    }
    setPreview("")
  }

  // 
  const handleSubmit = async () => {
    const { username, password, confirmPassword, bio } = userDetailes
    if (!username || !password || !confirmPassword || !bio) {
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
          for (let key in userDetailes) {
            if (key != "confirmPassword") {
              reqBody.append(key, userDetailes[key])
            }
          }
          const result = await editProfileApi(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Profile updated successfully")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setOffCanvas(false)
            setUserProfileUpdateStatus(result)
          } else {
            toast.error("Something went wrong")
          }
        } else {
          const result = await editProfileApi({ username, password, profile: existingProfile, bio }, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success("Profile updated successfully")
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setOffCanvas(false)
            setUserProfileUpdateStatus(result)

          } else {
            toast.error("Something went wrong")
          }
        }
      }
    }
  }


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetailes({
        ...userDetailes,
        username: user.username,
        bio: user.bio,
        password: user.password,
        confirmPassword: user.password
      })
      setExistingProfile(user.profile)
    }
  }, [])


  return (
    <>
      {offCanvas && <div>
        <div class="fixed inset-0 bg-gray-500/75 transition-opacity" aria-hidden="true"></div>
        <div className='bg-white h-full w-100 z-50 fixed top-0 left-0'>
          <div className="flex bg-gray-900 p-4 text-white justify-between">
            <h1 className='text-2xl'>Edit User Profile</h1>
            <button onClick={() => setOffCanvas(false)}><ImCancelCircle className='text-xl' /></button>
          </div>
          <div className="my-10 flex justify-center items-center">
            <label htmlFor="editUserProfile">
              <input onChange={(e) => handleUpload(e)} type="file" style={{ display: 'none' }} id='editUserProfile' />

              {existingProfile == "" ? <img src={preview ? preview : "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
                alt="no image" style={{ width: '200px', height: '200px', borderRadius: '50%' }} />
                :
                existingProfile.startsWith("https") ? <img src={preview ? preview : existingProfile}
                  alt="no image" style={{ width: '200px', height: '200px', borderRadius: '50%' }} />
                  :
                  <img src={preview ? preview : `${serverURL}/upload/${existingProfile}`}
                    alt="no image" style={{ width: '200px', height: '200px', borderRadius: '50%' }} />
              }

              <div style={{ marginLeft: '130px', marginTop: '-40px' }}></div>
            </label>
          </div>
          <div className='px-4'>
            <div className="mb-3">
              <input value={userDetailes.username} onChange={(e) => setUserDetailes({ ...userDetailes, username: e.target.value })} type="text" placeholder='Username' className='p-2 w-full bg-white border border-gray-200 rounded' />
            </div>
            {userDetailes.password != "googlePswd" && <div className="mb-3">
              <input value={userDetailes.password} onChange={(e) => setUserDetailes({ ...userDetailes, username: e.target.value })} type="text" placeholder='Password' className='p-2 w-full bg-white border border-gray-200 rounded' />
            </div>}
            {userDetailes.password != "googlePswd" && <div className="mb-3">
              <input value={userDetailes.confirmPassword} onChange={(e) => setUserDetailes({ ...userDetailes, username: e.target.value })} type="text" placeholder='Confirm Password' className='p-2 w-full bg-white border border-gray-200 rounded' />
            </div>}
            <div className="mb-3">
              <textarea value={userDetailes.bio} onChange={(e) => setUserDetailes({ ...userDetailes, bio: e.target.value })} placeholder='Bio' className='p-2 w-full bg-white border border-gray-200 rounded' rows={6} ></textarea>
            </div>

            <div className="flex justify-end my-5">
              <button type='button' onClick={handleReset} className='bg-amber-700 text-white px-5 py-3 rounded hover:border hover:border-amber-700 hover:text-amber-700 hover:bg-white'>Reset</button>
              <button type='button' onClick={handleSubmit} className='bg-green-700 text-white px-5 py-3 rounded hover:border hover:border-green-700 hover:text-green-700 hover:bg-white ms-4' >Update</button>
            </div>
          </div>
        </div>
      </div>}

      <div>
        <button onClick={() => setOffCanvas(true)} className='px-3 py-2 border border-blue-500 rounded hover:bg-blue-600  hover:text-white text-blue-500 flex'><RiEdit2Fill className='mt-1 me-2' />Edit</button>
      </div>

    </>
  )
}

export default Editprofile
