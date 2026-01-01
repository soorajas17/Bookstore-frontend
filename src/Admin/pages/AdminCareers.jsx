import React, { useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { MdCancel } from 'react-icons/md'
import { addJobApi, deleteJobApi, getAllApplicationApi, getAllJobsApi } from '../../service/allApi'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
import { serverURL } from '../../service/serverURL'

function AdminCareers() {
  const [jobPostStatus, setJobPostStatus] = useState(true)
  const [viewApplicantStatus, setViewApplicantStatus] = useState(false)
  const [modalStatus, setModalStatus] = useState(false)
  const [token, setToken] = useState("")
  const [allJobs, setAllJobs] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [allApplications, setAllApplications] = useState([])
  const [jobDetailes, setJobDetailes] = useState({
    jobTitle: "", jobLocation: "", jobType: "", Salary: "", Qualification: "", experience: "", description: ""
  })
  console.log(jobDetailes);

  // addjob
  const addJob = async () => {
    const { jobTitle, jobLocation, jobType, Salary, Qualification, experience, description } = jobDetailes
    if (!jobTitle || !jobLocation || !jobType || !Salary || !Qualification || !experience || !description) {
      alert("Please fill the form completely")
    } else {
      // reqHeader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await addJobApi(jobDetailes, reqHeader)
      // console.log(result);
      if (result.status == 200) {
        setModalStatus(false)
        handleReset()
        toast.success("Job added successfully")
        getAllJobs()
      } else if (result.status == 401) {
        toast.warning(result.response.data)
      } else {
        setModalStatus(false)
        handleReset()
        toast.error("Something went wrong")
      }
    }
  }
  const handleReset = () => {
    setJobDetailes({
      jobTitle: "", jobLocation: "", jobType: "", Salary: "", Qualification: "", experience: "", description: ""
    })
  }

  console.log(searchKey);

  // getalljob
  const getAllJobs = async () => {
    const result = await getAllJobsApi(searchKey)
    console.log(result);
    setAllJobs(result.data)
  }
  console.log(allJobs);

  // delete job
  const deleteJob = async (id) => {
    const result = await deleteJobApi(id)
    console.log(result);
    getAllJobs()
  }

  // getAllApplications
  const getAllApplication = async () => {
    try {
      const result = await getAllApplicationApi()
      console.log(result);
      setAllApplications(result.data)
    } catch (error) {
      console.log("Something went wrong...");
    }
  }
  console.log(allApplications);

  useEffect(() => {
    getAllJobs()
    if (viewApplicantStatus == true) {
      getAllApplication()
    }
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }
  }, [searchKey, viewApplicantStatus])


  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>
        <div>
          <h1 className='text-center text-3xl my-4 font-semibold'>Careers</h1>
          <div className='text-xl items-center justify-center flex my-10'>
            <button onClick={() => { setJobPostStatus(true); setViewApplicantStatus(false) }} className={jobPostStatus ? `px-4 py-3 border-gray-300 text-blue-500 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300 `}>Job Post</button>
            <button onClick={() => { setJobPostStatus(false); setViewApplicantStatus(true) }} className={viewApplicantStatus ? `px-4 py-3 border-gray-300 text-blue-500 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300 `}>View Applicant</button>
          </div>

          {jobPostStatus &&
            <div>
              <div className='md:flex justify-center items-center my-8 w-full md:px-20 px-5'>
                <div className='md:flex w-full ms-2 md:ms-0'>
                  <input onChange={(e) => setSearchKey(e.target.value)} className='border border-gray-200 p-2 placeholder-gray-200 md:w-1/4 w-3/4' placeholder='Search by title' type="text" />
                  <button className='px-3 py-2 bg-blue-900 text-white shadow hover:border hover:border-blue-900 hover:text-blue-900 hover:bg-white'>search</button>
                </div>
                <div>
                  <button onClick={() => setModalStatus(true)} className='px-3 py-2 w-full bg-green-700 mt-5 md:mt-0  p-2 md:ms-3 hover:bg-white hover:border hover:border-green-900 hover:text-green-900  text-white'>Add Job +</button>
                </div>
              </div>

              <div className='md:px-20 py-5 px-3'>
                {allJobs?.length > 0 ?
                  allJobs?.map((job, index) => (
                    <div key={index} className='shadow border border-gray-200 mt-4'>
                      <div className='md:grid grid-cols-[8fr_1fr] p-5'>
                        <div>
                          <h1 className='mb-3 text-2xl'>{job?.jobTitle}</h1>
                          <hr />
                          <p className='mt-3'> {job.jobLocation}</p>
                          <p className='mt-3'>Job Type:{job?.jobType}</p>
                          <p className='mt-3'>Salary:{job?.Salary}</p>
                          <p className='mt-3'>Qualification:{job?.Qualification}</p>
                          <p className='mt-3'>Experience:{job?.experience}</p>
                          <p className='mt-3 text-justify'>Description: {job?.description}</p>
                        </div>
                        <div className='flex  md:justify-center justify-end items-start'>
                          <button onClick={() => deleteJob(job?._id)} type='button' className='bg-red-800 mt-5 md:mt-0 text-white rounded p-3 hover:bg-white hover:border hover:border-red-800 hover:text-red-800'>Delete</button>
                        </div>
                      </div>
                    </div>
                  ))
                  :
                  <p className='text-2xl mt-4 text-red-500'>No job added</p>}
              </div>

            </div>
          }

          {viewApplicantStatus &&
            <div className='p-10 overflow-x-auto'>
              {allApplications?.length > 0 ?
                <table className='w-full my-3 shadow'>
                  <thead>
                    <tr>
                      <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Sl</th>
                      <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Job title</th>
                      <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'> Name</th>
                      <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Qualification</th>
                      <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Email</th>
                      <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Phone</th>
                      <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Cover letter</th>
                      <th className='p-3 text-center bg-blue-800 text-white border border-gray-500'>Resume</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allApplications?.map((item, index) => (
                      <tr>
                        <td className='border border-gray-500 p-2'>{index + 1}</td>
                        <td className='border border-gray-500 p-2'>{item?.jobTitle}</td>
                        <td className='border border-gray-500 p-2'>{item?.fullname}</td>
                        <td className='border border-gray-500 p-2'>{item?.qualification}</td>
                        <td className='border border-gray-500 p-2'>{item?.email}</td>
                        <td className='border border-gray-500 p-2'>{item?.phone}</td>
                        <td className='border border-gray-500 p-2'>{item?.coverletter}</td>
                        <td className='text-blue-700 border border-gray-500 p-2 underline' ><Link to={`${serverURL}/pdfUpload/${item?.resume}`} target='_blank'>Resume</Link></td>
                      </tr>
                    ))
                    }
                  </tbody>
                </table>
                :
                <p className='text-2xl mt-4 text-red-500'>No application yet....</p>}
            </div>
          }
        </div>
      </div>

      {modalStatus &&
        <div id="dialog" aria-labelledby="dialog-title" className="fixed inset-0 size-auto  overflow-y-auto bg-transparent backdrop:bg-transparent">
          <div className="fixed inset-0 bg-gray-900/50 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"></div>

          <div tabindex="0" class="flex min-h-full items-end justify-center p-4 text-center focus:outline-none sm:items-center  sm:p-0">
            <div class="relative transform overflow-hidden rounded-lg bg-gray-800 text-left  shadow-xl outline -outline-offset-1 outline-white/10 transition-all sm:w-full sm:max-w-lg ">
              <div class="bg-gray-800 flex justify-between text-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 ">
                <h1 className='text-2xl'>Application Form</h1>
                <MdCancel onClick={() => { setModalStatus(false), handleReset() }} />
              </div>
              <div className='bg-white px-4 pt-3 pb-4 sm:p-6 sm:pb-4'>
                <div className='mb-3'>
                  <input type="text" value={jobDetailes.jobTitle} onChange={(e) => setJobDetailes({ ...jobDetailes, jobTitle: e.target.value })} placeholder='Job title' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input type="text" value={jobDetailes.jobLocation} onChange={(e) => setJobDetailes({ ...jobDetailes, jobLocation: e.target.value })} placeholder='Location' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input type="text" value={jobDetailes.jobType} onChange={(e) => setJobDetailes({ ...jobDetailes, jobType: e.target.value })} placeholder='Job type' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input type="text" value={jobDetailes.Salary} onChange={(e) => setJobDetailes({ ...jobDetailes, Salary: e.target.value })} placeholder='Salary' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input type="text" value={jobDetailes.Qualification} onChange={(e) => setJobDetailes({ ...jobDetailes, Qualification: e.target.value })} placeholder='Qualification' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <input type="text" value={jobDetailes.experience} onChange={(e) => setJobDetailes({ ...jobDetailes, experience: e.target.value })} placeholder='Experience' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
                <div className='mb-3'>
                  <textarea type="text" value={jobDetailes.description} onChange={(e) => setJobDetailes({ ...jobDetailes, description: e.target.value })} placeholder='Description' className='p-2 border border-gray-400 rounded placeholder-gray-500 w-full' />
                </div>
              </div>

              <div className="bg-gray-100 px-4 py-3 flex justify-end gap-3">
                <button type='button' onClick={handleReset} className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700">
                  Reset
                </button>
                <button type='button' onClick={addJob} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">
                  Add
                </button>
              </div>

            </div>
          </div>
        </div>}
    </>
  )
}

export default AdminCareers
