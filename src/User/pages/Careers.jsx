import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { FaLocationDot } from "react-icons/fa6";
import { MdCancel } from "react-icons/md";
import { addApplicationApi, getAllJobsApi } from '../../service/allApi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'

function Careers() {

  const [modalStatus, setModalStatus] = useState(false)
  const [searchKey, setSearchKey] = useState("")
  const [allJobs, setAllJobs] = useState([])
  const [token, setToken] = useState("")
  const navigate = useNavigate()
  const [applicationData, setApplicationData] = useState({
    jobTitle: "",
    fullname: "",
    email: "",
    qualification: "",
    phone: "",
    coverletter: "",
    resume: ""
  })
  console.log(applicationData);

  const getAllJobs = async () => {
    const result = await getAllJobsApi(searchKey)
    console.log(result);
    setAllJobs(result.data)
  }
  console.log(allJobs);

  // reset
  const handleReset = () => {
    setApplicationData({
      jobTitle: "",
      fullname: "",
      email: "",
      qualification: "",
      phone: "",
      coverletter: "",
      resume: ""
    })
    document.getElementById("fileInput").value = ""
  }

  const openModal = (title) => {
    // console.log(title);
    setModalStatus(true)
    setApplicationData({ ...applicationData, jobTitle: title })
  }

  // add application
  const addApplication = async () => {
    const { jobTitle, fullname, email, qualifiaction, phone, coverletter, resume } = applicationData
    if (!token) {
      toast("Please login to apply for this job")
      navigate("/login")
    } else if (!fullname, !email, !qualifiaction, !phone, !coverletter, !resume) {
      alert("Fill the form completely")
    } else {
      // reqHeader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const reqBody = new FormData()
      for (let key in applicationData) {
        reqBody.append(key, applicationData[key])
      }

      const result = await addApplicationApi(reqBody, reqHeader)
      console.log(result);

      if (result.status == 200) {
        toast.success("Job submitted successfully")
      } else if (result.status == 406) {
        toast.warning(result.response.data)
      } else {
        toast.error("Something went wrong")
      }
      handleReset()
      setModalStatus(false)
    }
  }

  useEffect(() => {
    getAllJobs()
  }, [searchKey])

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
  })

  return (
    <>
      <Header />

      <div className='md:grid grid-cols-[1fr_4fr_1fr] my-10'>
        <div></div>
        <div className='p-5'>
          <h1 className='text-center text-3xl'>Careers</h1>
          <p className='text-justify mt-5'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia esse, expedita repellendus harum ullam porro, officiis ratione sit nobis nisi adipisci ab voluptatem, quo reiciendis qui. Iusto explicabo sit architecto?
            Sapiente a officia tenetur eos recusandae enim accusamus, dolor praesentium error maxime iure fugit architecto impedit quia placeat quo odit minima magni unde atque? Distinctio blanditiis harum placeat illo magni.
            Maxime harum fuga, neque, eum deleniti dolor ipsa animi officiis minus provident quam praesentium quis excepturi aliquid porro, voluptatem rem saepe asperiores magni sed corrupti libero molestias soluta tempora. Mollitia.
          </p>
        </div>
        <div></div>
      </div>
      {/* ---------------- */}
      <h1 className='md:ms-20 ms-5 text-2xl'>Current Opening</h1>
      <div className='md:grid grid-cols-3 mb-10 px-5'>
        <div></div>
        <div className="flex">
          <input onChange={(e) => setSearchKey(e.target.value)} className='bg-white p-2 w-full border border-gray-200' type="text" placeholder='Search by title..' />
          <button className='bg-green-900 px-4 py-3 text-white hover:bg-green-950'>Search</button>
        </div>
        <div></div>
      </div>

      {/* ------------ */}

      <div className='md:grid grid-cols-[1fr_4fr_1fr] my-10 px-10'>
        <div></div>
        <div>
          {
            allJobs?.length > 0 ?
              allJobs.map((item, index) => (
                <div key={index} className="p-5 shadow rounded">
                  <div className='grid grid-cols-[8fr_1fr]'>
                    <div>
                      <h1 className='text-2xl'>{item?.jobTitle}</h1>
                      <hr className='border-gray-300 mt-3' />
                    </div>
                    <div>
                      <button onClick={() => openModal(item?.jobTitle)} className='bg-blue-800 px-4 py-3 text-white ms-4'>Apply</button>
                    </div>
                  </div>

                  <div className='my-3'>
                    <h1 className='mt-3 text-blue-700 flex'><FaLocationDot className='mt-1 me-1' />{item?.jobLocation}</h1>
                    <h1 className='mt-3 '>Job Type:{item?.jobType}</h1>
                    <h1 className='mt-3'>Salary:{item?.Salary}</h1>
                    <h1 className='mt-3'>Qualification:{item?.qualification}</h1>
                    <h1 className='mt-3'>Experience:{item?.experience}</h1>
                    <h1 className='mt-3'>Description: {item?.description} </h1>
                  </div>
                </div>
              ))
              :
              <p className='text-3xl text-red-500'>No Jobs Added...</p>
          }
        </div>


        <div></div>
      </div>

      {modalStatus && <div>
        <div id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto  overflow-y-auto bg-transparent backdrop:bg-transparent">
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></div>

          <div tabindex="0" class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center sm:p-0">
            <div class="relative transform overflow-hidden rounded-lg bg-white text-left outline -outline-offset-1 outline-white/10 transition-all ">
              <div class="bg-gray-800 flex justify-between text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <h1 >Application Form</h1>
                <MdCancel onClick={() => {
                  setModalStatus(false)
                  handleReset()
                }
                } />
              </div>

              <div className="p-4">
                <div className='md:grid grid-cols-2'>
                  <div className='px-2'>
                    <div className='mb-3'>
                      <input type="text" value={applicationData.fullname} onChange={(e) => setApplicationData({ ...applicationData, fullname: e.target.value })} placeholder='FUll Name' className='p-2 border border-gray-200 w-full rounded' />
                    </div>
                    <div className='mb-3'>
                      <input type="text" value={applicationData.email} onChange={(e) => setApplicationData({ ...applicationData, email: e.target.value })} placeholder='Email Id' className='p-2 border border-gray-200 w-full rounded' />
                    </div>
                  </div>
                  <div>
                    <div className='mb-3'>
                      <input type="text" value={applicationData.qualification} onChange={(e) => setApplicationData({ ...applicationData, qualification: e.target.value })} placeholder='Qualification' className='p-2 border border-gray-200 w-full rounded' />
                    </div>
                    <div className='mb-3'>
                      <input type="text" value={applicationData.phone} onChange={(e) => setApplicationData({ ...applicationData, phone: e.target.value })} placeholder='Phone' className='p-2 border border-gray-200 w-full rounded' />
                    </div>
                  </div>
                </div>

                <div className='px-2'>
                  <textarea value={applicationData.coverletter} onChange={(e) => setApplicationData({ ...applicationData, coverletter: e.target.value })} name="" id="" placeholder='Cover Letter' className='p-2 border border-gray-200 w-full rounded'></textarea>
                </div>

                <div className='px-2 mb-5'>
                  <label htmlFor="">Upload Resume:</label>
                  <input id="fileInput" onChange={(e) => setApplicationData({ ...applicationData, resume: e.target.files[0] })} type="file" name=" " className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
                </div>
              </div>
              <div className='bg-gray-300 px-4 py-3 sm:flex justify-end'>
                <button type='button' onClick={handleReset} className='inline-flex justify-center rounded-md bg-yellow-600 px-3 py-2 text-sm text-white'>Reset</button>
                <button type='button' onClick={addApplication} className='ms-4 inline-flex justify-center rounded-md bg-green-600 px-3 py-2 text-sm text-white'>Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>}
    </>
  )
}

export default Careers
