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
<div className="min-h-screen pt-12 pb-12 w-full bg-gradient-to-br from-zinc-950 via-black to-zinc-950 flex justify-center items-center relative overflow-hidden">
  
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#6b21a810_0%,transparent_60%)]"></div>

  <div className="w-full max-w-md px-4"> 
    
    <div className="bg-zinc-900 border border-zinc-700 rounded-3xl shadow-2xl shadow-black/80 p-8 md:p-10 backdrop-blur-xl">
      
     
      <div className="flex justify-center mb-6">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500 via-purple-600 to-fuchsia-500 flex items-center justify-center shadow-xl border border-white/10">
          <FaRegUserCircle className="text-7xl text-white" />
        </div>
      </div>

      <h1 className="text-3xl font-bold text-white text-center mb-8 tracking-tight">
        {register ? "Create New Account" : "Sign In"}
      </h1>

      <div className="space-y-6">
        
        {register && (
          <div>
            <label className="text-zinc-400 text-sm mb-2 block">Username</label>
            <input
              value={userDetailes.username}
              onChange={(e) => setUserDetailes({ ...userDetailes, username: e.target.value })}
              type="text"
              placeholder="Enter username"
              className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:border-violet-500 outline-none transition-all"
            />
          </div>
        )}

        <div>
          <label className="text-zinc-400 text-sm mb-2 block">Email Address</label>
          <input
            value={userDetailes.email}
            onChange={(e) => setUserDetailes({ ...userDetailes, email: e.target.value })}
            type="email"
            placeholder="you@example.com"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:border-violet-500 outline-none transition-all"
          />
        </div>

        <div>
          <label className="text-zinc-400 text-sm mb-2 block">Password</label>
          <input
            value={userDetailes.password}
            onChange={(e) => setUserDetailes({ ...userDetailes, password: e.target.value })}
            type="password"
            placeholder="••••••••"
            className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-white focus:border-violet-500 outline-none transition-all"
          />
        </div>

        {/* Button */}
        <button
          type="button"
          onClick={register ? handleRegister : handleLogin}
          className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 py-4 rounded-2xl text-white font-semibold text-lg shadow-lg shadow-violet-500/40 hover:shadow-xl transition-all duration-300 mt-4"
        >
          {register ? "Create Account" : "Sign In"}
        </button>

        {/* Google Login  */}
        {!register && (
          <>
            <div className="relative my-6">
              <div className="border-t border-zinc-700"></div>
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-zinc-900 px-6 text-zinc-500 text-sm">OR</span>
            </div>

            <div className="flex justify-center">
              <GoogleLogin
                onSuccess={credentialResponse => {
                  console.log(credentialResponse);
                  handleGoogleLogin(credentialResponse);
                }}
                onError={() => console.log('Login Failed')}
              />
            </div>
          </>
        )}

        {/* Toggle Text */}
        <div className="text-center text-zinc-400 mt-6">
          {register ? (
            <p>
              Already have an account?{" "}
              <Link to="/login" className="text-violet-400 hover:text-violet-300 font-medium">Sign in</Link>
            </p>
          ) : (
            <p>
              Don't have an account?{" "}
              <Link to="/register" className="text-violet-400 hover:text-violet-300 font-medium">Create one</Link>
            </p>
          )}
        </div>
      </div>
    </div>
  </div>
</div>    </>
  )
}

export default Auth
