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
      <div className="p-3 flex justify-between items-center">
        <div className='flex items-center'>
          <img style={{ width: "60px", height: "60px" }} src="https://png.pngtree.com/png-vector/20230124/ourlarge/pngtree-flat-design-book-store-png-image_6571347.png" alt="" />
          <h1 className='text-xl flex md:hidden font-bold'>BOOK STORE</h1>
        </div>
        <div className='ms-40'>
          <h1 className='text-3xl hidden md:flex font-bold'>BOOK STORE</h1>
        </div>
        <div className='hidden md:flex items-center'>
          <FaInstagram className='text-3xl me-3' />
          <CiTwitter className='text-3xl me-3' />
          <FaFacebook className='text-3xl me-3' />

          {!token ? <div className='ms-3'>
            <Link to={"/login"}>
              <button className='border flex px-4 py-3 border-black rounded items-center'>Login</button>
            </Link>
          </div>
            :
            <div class=" relative inline-block">
              <button onClick={() => setDropDownStatus(!dropDownStatus)} class="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold  inset-ring-1 inset-ring-white/5 hover:bg-white/20">
                <img style={{ width: '50px', height: '50px' }}
                  src={userProfile == "" ? "https://tse1.mm.bing.net/th/id/OIP.abQAhRCscD-CSUF_zMSA3AHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3"
                    : userProfile.startsWith("https") ? userProfile
                      :
                      `${serverURL}/upload/${userProfile}`} alt="" referrerPolicy='no-referrer' />
              </button>

              {dropDownStatus && <div anchor="bottom end" popover class="absolute z-1 right-0 w-56 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                <div class="py-1">
                  <Link to={"/profile"}>
                    <a href="#" class="block px-4 py-2 text-sm text-gray-300 focus:bg-white/5 focus:text-white focus:outline-hidden">Profile</a>
                  </Link>
                  <button onClick={handleLogout} type="submit" class="block w-full px-4 py-2 text-left text-sm text-gray-300 focus:bg-white/5 focus:text-white focus:outline-hidden">Sign out</button>

                </div>
              </div>}
            </div>}

        </div>
      </div>

      <nav className='bg-gray-900 p-3'>
        <div className='md:hidden flex justify-between'>
          <span onClick={() => setShow(!show)}><IoMdMenu className='text-white text-3xl mt-2' /></span>
          {!token ? <Link to={"/login"}>
            <button className='border flex px-4 py-3 text-white border-white rounded items-center'>Login</button>
          </Link>
            :
            <div class=" relative inline-block">
              <button onClick={() => setDropDownStatus(!dropDownStatus)} class="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white/10 px-3 py-2 text-sm font-semibold  inset-ring-1 inset-ring-white/5 hover:bg-white/20">
                <img style={{ width: '50px', height: '50px' }}
                  src={userProfile == "" ? "https://tse1.mm.bing.net/th/id/OIP.abQAhRCscD-CSUF_zMSA3AHaHa?w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3"
                    : userProfile.startsWith("https") ? userProfile
                      :
                      `${serverURL}/upload/${userProfile}`} alt="" referrerPolicy='no-referrer' />

              </button>

              {dropDownStatus && <div anchor="bottom end" popover class="absolute  z-0 right-0 w-56 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition transition-discrete [--anchor-gap:--spacing(2)] data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in">
                <div class="py-1">
                  <Link to={"/profile"}>
                    <a href="#" class="block px-4 py-2 text-sm text-gray-300 focus:bg-white/5 focus:text-white focus:outline-hidden">Profile</a>
                  </Link>
                  <button onClick={handleLogout} type="submit" class="block w-full px-4 py-2 text-left text-sm text-gray-300 focus:bg-white/5 focus:text-white focus:outline-hidden">Sign out</button>

                </div>
              </div>}
            </div>}

        </div>
        <ul className={show ? "md:flex text-white " : "md:flex hidden justify-center text-white gap-10"}>
          <Link to={"/ "}><li>Home</li></Link>
          <Link to={"/allbooks"}> <li>Books</li></Link>
          <Link to={"careers"}><li>Careers</li></Link>
          <Link to={"contact"}> <li>Contact</li></Link>
        </ul>
      </nav>
    </>
  )
}

export default Header
