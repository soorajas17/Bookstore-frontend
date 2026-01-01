import React, { useState } from 'react'
import { FaRegUserCircle } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { googleLoginApi, loginApi, registerApi } from '../../service/allApi';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode";

function Auth({ register }) {

  const [userDetailes, setUserDetailes] = useState({
    username: "",
    email: "",
    password: ""
  })

  const navigate = useNavigate()

  const handleRegister = async () => {
    const { username, email, password } = userDetailes
    if (!username || !email || !password) {
      toast.info("fill the form completely")
    } else {
      const result = await registerApi(userDetailes)
      console.log(result);

      if (result.status == 200) {
        toast.success("Registerd successfully")
        setUserDetailes({
          username: "",
          email: "",
          password: ""
        })
        navigate("/login")
      } else if (result.status == 406) {
        toast.warning(result.response.data)
        setUserDetailes({
          username: "",
          email: "",
          password: ""
        })
      } else {
        toast.error("Something went wrong")
        setUserDetailes({
          username: "",
          email: "",
          password: ""
        })
      }
    }
  }

  // login
  const handleLogin = async () => {
    const { email, password } = userDetailes
    if (!email || !password) {
      toast.info("fill the form completely")
    } else {
      const result = await loginApi({ email, password })
      console.log(result);

      if (result.status == 200) {
        toast.success("Login successfull")
        sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
        sessionStorage.setItem("token", result.data.token)
        setUserDetailes({
          username: "",
          email: "",
          password: ""
        })
        // admin
        if (result.data.existingUser.email == "admin@gmail.com") {
          setTimeout(() => {
            navigate("/admin-home")
          }, 2000);
        } else {
          setTimeout(() => {
            navigate("/")
          }, 2000);
        }

      } else if (result.status == 403 || result.status == 406) {
        toast.warning(result.response.data)
        setUserDetailes({
          username: "",
          email: "",
          password: ""
        })
      } else {
        toast.error("something went wrong")
        setUserDetailes({
          username: "",
          email: "",
          password: ""
        })
      }
    }
  }

  // 
  const handleGoogleLogin = async (credentialResponse) => {
    console.log(credentialResponse);
    // credential
    const details = jwtDecode(credentialResponse.credential);
    console.log(details);

    const result = await googleLoginApi({ username: details.name, email: details.email, password: "googlePswd", profile: details.picture })
    console.log(result);
    if (result.status == 200) {
      toast.success("Login successfull")
      sessionStorage.setItem("existingUser", JSON.stringify(result.data.existingUser))
      sessionStorage.setItem("token", result.data.token)
      setTimeout(() => {
        navigate("/")
      }, 2000);
    } else {
      toast.error("Something went wrong..")
    }
  }

  return (
    <>
      <div className='pt-10  w-full h-full bg-[url("https://myultrasoundtutor.com/wp-content/uploads/bg-login.jpg")] flex justify-center items-center flex-col'>
        <h1 className='text-4xl font-bold'>BOOK STORE</h1>
        <div className='md:grid grid-cols-3 w-full mt-9'>
          <div></div>
          <div className="p-5">
            <form action="" className='bg-gray-900 p-10 rounded flex justify-center items-center flex-col w-full '>
              <div style={{ width: "70px", height: "70px", borderRadius: "50%", border: "1px solid white" }} className='flex justify-center items-center text-white'>
                <FaRegUserCircle className='text-7xl' />
              </div>

              {register ? <h1 className='text-white text-2xl my-5'>Register</h1> :
                <h1 className='text-white text-2xl my-5'>Login</h1>}

              {register && <div className='my-3 w-full'>
                <label htmlFor="" className='text-white my-3'>Username</label>
                <input value={userDetailes.username} onChange={(e) => setUserDetailes({ ...userDetailes, username: e.target.value })} type="text" placeholder='Enter your username' className='w-full bg-white rounded p-2' />
              </div>}
              <div className='my-3 w-full'>
                <label htmlFor="" className='text-white my-3'>Email</label>
                <input value={userDetailes.email} onChange={(e) => setUserDetailes({ ...userDetailes, email: e.target.value })} type="text" placeholder='Enter your email' className='w-full bg-white rounded p-2' />
              </div>
              <div className='my-3 w-full'>
                <label htmlFor="" className='text-white my-3'>Password</label>
                <input value={userDetailes.password} onChange={(e) => setUserDetailes({ ...userDetailes, password: e.target.value })} type="text" placeholder='Enter your password' className='w-full bg-white rounded p-2' />
              </div>
              <div className='w-full my-3'>
                {register ? <button type='button' onClick={handleRegister} className='w-full bg-green-700 p-2 rounded text-white hover:bg-green-800 mb-2'>Register</button> :
                  <button type='button' onClick={handleLogin} className='w-full bg-green-700 p-2 rounded text-white hover:bg-green-800'>Login</button>}
              </div>

              {!register && <div>
                <p className='text-white'>-------------- or --------------</p>
                <div className="my-3 w-full">
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      console.log(credentialResponse);
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />;
                </div>
              </div>}

              <div className="text-white">
                {register ? <p>Are you a already user? <Link to={"/login"} className='text-blue-400 Underline'>Login</Link> </p> :
                  <p>Are you a new user? <Link to={"/register"} className='text-blue-400 Underline'>Register</Link> </p>}
              </div>

            </form>
          </div>
          <div></div>
        </div>
      </div>
    </>
  )
}

export default Auth
