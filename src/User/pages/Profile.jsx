import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import Editprofile from '../components/Editprofile'
import { MdVerifiedUser } from "react-icons/md";
import { addBookApi, deleteABookApi, getAllUserAddedBookApi, getAllUserBroughtBookApi } from '../../service/allApi';
import { serverURL } from '../../service/serverURL';
import { userProfileUpdateContext } from '../../context/ContextShare';
function Profile() {

  const [sellStatus, setSellStatus] = useState(true)
  const [bookStatus, setBookStatus] = useState(false)
  const [purchaseStatus, setPurchaseStatus] = useState(false)
  const [preview, serPreview] = useState("")
  const [allUploadImages, setAllUploadImages] = useState([])
  const [token, setToken] = useState("")
  const [userAddedBook, setUserAddedBook] = useState([])
  const [userBroughtBook, setUserBroughtBook] = useState([])
  const [deleteStatus, setDeleteStatus] = useState("")

  // 
  const { userProfileUpdateStatus } = useContext(userProfileUpdateContext)

  const [bookDetailes, setBookDetailes] = useState({
    title: "",
    author: "",
    publisher: "",
    languages: "",
    noofpages: "",
    isbn: "",
    imgUrl: "",
    category: "",
    price: "",
    dprice: "",
    abstract: "",
    uploadImages: []
  })
  // console.log(bookDetailes);
  // console.log(token);

  const [userDetailes, setUserDetailes] = useState({
    bio: "",
    profile: "",
    username: ""
  })

  console.log(userDetailes);

  const handleUpload = (e) => {
    console.log(e.target.files);
    const fileArray = bookDetailes.uploadImages
    fileArray.push(e.target.files[0])
    setBookDetailes({ ...bookDetailes, uploadImages: fileArray })
    const url = URL.createObjectURL(e.target.files[0])
    serPreview(url)

    let images = allUploadImages
    images.push(url)
    setAllUploadImages(images)
    console.log(allUploadImages);
  }
  // console.log(preview);

  // 
  const handleReset = () => {
    setBookDetailes({
      title: "",
      author: "",
      publisher: "",
      languages: "",
      noofpages: "",
      isbn: "",
      imgUrl: "",
      category: "",
      price: "",
      dprice: "",
      abstract: "",
      uploadImages: []
    })
    setAllUploadImages([])
    serPreview("")
  }

  // 
  const handleSubmit = async () => {
    const { title, author, publisher, languages, noofpages, isbn, imgUrl, category, price, dprice, abstract, uploadImages } = bookDetailes

    console.log(title, author, publisher, languages, noofpages, isbn, imgUrl, category, price, dprice, abstract, uploadImages)


    if (!title || !author || !publisher || !languages || !noofpages || !isbn || !imgUrl || !category || !price || !dprice || !abstract || uploadImages.length == 0) {
      alert("Please fill the form completely")
    } else {

      // if there is upload content the data should be send as form data.
      // 1.create an object from the formData class
      const reqBody = new FormData()

      // reqBody.append("title",title)
      // reqBody.append("author",author)

      for (let key in bookDetailes) {
        if (key !== "uploadImages") {
          reqBody.append(key, bookDetailes[key])
        } else {
          bookDetailes.uploadImages.map((item) => (
            reqBody.append("uploadImages", item)
          ))
        }
      }

      // create reqHeader

      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }

      const result = await addBookApi(reqBody, reqHeader)
      console.log(result);

      if (result.status == 200) {
        alert("Book added successfully")
        setBookDetailes({
          title: "",
          author: "",
          publisher: "",
          languages: "",
          noofpages: "",
          isbn: "",
          imgUrl: "",
          category: "",
          price: "",
          dprice: "",
          abstract: "",
          uploadImages: []
        })
        setAllUploadImages([])
      } else {
        alert("Error in adding book")
      }
    }
  }

  // get all user added books
  const getAllUserAddedBooks = async () => {
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUserAddedBookApi(reqHeader)
    setUserAddedBook(result.data);
  }
  // console.log(userAddedBook);


  // getAlluser brought book
  const getAllUserBroughtBook = async () => {
    // reqHeader
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const result = await getAllUserBroughtBookApi(reqHeader)
    // console.log(result);
    setUserBroughtBook(result.data)
  }
  console.log(userBroughtBook);

  // delete
  const deleteABook = async (id) => {
    const result = await deleteABookApi(id)
    console.log(result);
    setDeleteStatus(result)
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const user = JSON.parse(sessionStorage.getItem("existingUser"))
      setUserDetailes({
        username: user.username,
        bio: user.bio,
        profile: user.profile
      })
    }
  }, [userProfileUpdateStatus])


  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))

      if (bookStatus == true) {
        getAllUserAddedBooks()
      } else if (purchaseStatus == true) {
        getAllUserBroughtBook()
      } else {
        console.log(`something went wrong...`);
      }
    }
  }, [bookStatus, purchaseStatus, deleteStatus])


  return (
    <>
      <Header />

      <div className='bg-gray-900' style={{ height: '200px' }}></div>
      <div style={{ width: "230px", height: "230px", borderRadius: "50px", marginTop: "-130px", marginLeft: "70px" }}>
        {<img style={{ width: "200px", height: "200px", borderRadius: "50%" }}
          src={userDetailes?.profile == "" ? "https://img.freepik.com/premium-photo/male-female-profile-avatar-user-avatars-gender-icons_1020867-75072.jpg"
            :
            userDetailes.profile?.startsWith("https") ? userDetailes?.profile
              :
              `${serverURL}/upload/${userDetailes.profile}`
              
          } alt="" />}
      </div>
      <div className='flex justify-between my-5 md:px-20 px-10'>
        <div className='flex justify-center items-center'>
          <h1 className='text-2xl'>{userDetailes?.username}</h1>
          <MdVerifiedUser className='ms-3 text-blue-400 mt-' />
        </div>
        <Editprofile />
      </div>
      {/* <p className='textjustify md:px-20 px-10 my-5 text-lg'>{userDetailes.bio == "" ? "Hello i'm cristiano ronaldo" : userDetailes?.bio}</p> */}

      {/* tabs */}
      <div className='flex justify-center items-center text-xl my-10'>

        <button onClick={() => { setSellStatus(true); setBookStatus(false); setPurchaseStatus(false) }} className={sellStatus ? `px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Sell Book</button>
        <button onClick={() => { setSellStatus(false); setBookStatus(true); setPurchaseStatus(false) }} className={bookStatus ? `px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Book Status</button>
        <button onClick={() => { setSellStatus(false); setBookStatus(false); setPurchaseStatus(true) }} className={purchaseStatus ? `px-4 py-3 text-blue-500 border-gray-300 border-l border-r border-t rounded` : `px-4 py-3 border-b border-gray-300`}>Purchase History</button>
      </div>

      {sellStatus && <div className='p-10'>
        <div className='md:grid grid-cols-2 gap-6 bg-gray-400 p-6 rounded'>

          <h1 className='col-span-2 text-3xl text-center font-bold text-white mb-4'>Book Detailes</h1>
          <div className='flex flex-col ' >
            <input value={bookDetailes.title} onChange={(e) => setBookDetailes({ ...bookDetailes, title: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='Title' />
            <input value={bookDetailes.author} onChange={(e) => setBookDetailes({ ...bookDetailes, author: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='Author' />
            <input value={bookDetailes.noofpages} onChange={(e) => setBookDetailes({ ...bookDetailes, noofpages: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='No of pages' />
            <input value={bookDetailes.imgUrl} onChange={(e) => setBookDetailes({ ...bookDetailes, imgUrl: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='Image URL' />
            <input value={bookDetailes.price} onChange={(e) => setBookDetailes({ ...bookDetailes, price: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='Price' />
            <input value={bookDetailes.dprice} onChange={(e) => setBookDetailes({ ...bookDetailes, dprice: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='Discount price' />
            <textarea value={bookDetailes.abstract} onChange={(e) => setBookDetailes({ ...bookDetailes, abstract: e.target.value })} className='bg-white p-2 h-32 rounded' placeholder='abstract' ></textarea>
          </div>

          <div className='flex flex-col'>
            <input value={bookDetailes.publisher} onChange={(e) => setBookDetailes({ ...bookDetailes, publisher: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='Publisher' />
            <input value={bookDetailes.languages} onChange={(e) => setBookDetailes({ ...bookDetailes, languages: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='Language' />
            <input value={bookDetailes.isbn} onChange={(e) => setBookDetailes({ ...bookDetailes, isbn: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='ISBN' />
            <input value={bookDetailes.category} onChange={(e) => setBookDetailes({ ...bookDetailes, category: e.target.value })} className='bg-white mb-3 rounded p-2' type="text" placeholder='Category' />

            <div className="flex justify-center items-center flex-col mt-8">
              {!preview ? <label htmlFor="UploadBookImg">
                <input onChange={(e) => handleUpload(e)} id='UploadBookImg' type="file" style={{ display: 'none' }} />
                <img style={{ width: "200px", height: "200px" }} src="https://static.vecteezy.com/system/resources/previews/000/424/510/original/upload-icon-vector-illustration.jpg" alt="" />
              </label>
                :
                <img style={{ width: "200px", height: "200px" }} src={preview} alt="" />
              }

              {preview && <div className='mt-5 flex items-center gap-3'>

                {allUploadImages.map((item) => (
                  <img style={{ width: "50px", height: "50px" }} src={item} alt="" />
                ))
                }


                {allUploadImages.length < 3 && <label htmlFor="UploadBookImg">
                  <input onChange={(e) => handleUpload(e)} id='UploadBookImg' type="file" style={{ display: 'none' }} />
                  <img style={{ width: "50px", height: "50px" }} src="https://static.vecteezy.com/system/resources/previews/020/936/437/original/upload-file-icon-for-your-website-design-logo-app-ui-free-vector.jpg" alt="" />
                </label>}
              </div>}

            </div>
          </div>

          <div className='col-span-2 flex justify-end mt-4'>
            <button onClick={handleReset} className='bg-red-600 px-4 py-2 rounded text-white me-2'>Reset</button>
            <button onClick={handleSubmit} className='bg-green-600 px-4 py-2 rounded text-white'>Submit</button>
          </div>
        </div>

      </div>}

      {bookStatus &&
        <div className='p-10'>
          {userAddedBook?.length > 0 ?
            userAddedBook?.map((item) => (
              <div className='flex justify-center mt-5'>
                <div className='border rounded border-white shadow p-5 bg-gray-300 max-w-5xl w-full'>
                  <div className='md:grid grid-cols-[4fr_1fr] gap-6 items-center'>
                    <div>
                      <h1 className='text-2xl font-bold mb-2'>{item?.title}</h1>
                      <p className='font-semibold mb-2'>{item?.author}</p>
                      <p className='text-blue-500 text-lg mb-3'>₹{item?.price}</p>
                      <p className="text-justify">{item?.abstract}</p>
                    </div>

                    <div className='flex justify-end'>
                      <img className='w-52 h-60 rounded shadow-lg' src={item?.imgUrl} alt="" />
                    </div>
                  </div>
                  <div className='flex mt-5 justify-between items-center'>
                    <div className='flex items-center gap-3'>
                      {item?.status == "Pending" ?
                        <img style={{ width: "100px", height: "100px" }} src="https://psdstamps.com/wp-content/uploads/2022/04/round-pending-stamp-png.png" alt="" />
                        : item?.status == "Approved" ?
                          <img style={{ width: "100px", height: "100px" }} src="https://tse3.mm.bing.net/th/id/OIP.79yX24EZnAo9h08exhX1HAHaGp?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />
                          :
                          <img style={{ width: "100px", height: "100px" }} src="https://tse2.mm.bing.net/th/id/OIP.MdI2i-cQm_sxSyXUn5iGywHaFw?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" alt="" />}
                    </div>
                    <button onClick={() => deleteABook(item?._id)} className='px-3 py-2 bg-red-500 rounded text-white'>Delete</button>
                  </div>
                </div>
              </div>
            ))

            :
            <div className='flex justify-center flex-col items-center'>
              <img className='w-52' src="https://media.istockphoto.com/id/1415279435/vector/vector-no-books-or-reading-sign-on-white-background.jpg?s=612x612&w=0&k=20&c=Spru3oZp8rh0jYJ0QmUfBP8jqWtlXsf3FmGM2-EwSlY=" alt="" />
              <p className='text-2xl text-red-600 font-bold'>No Books Added..</p>
            </div>}

        </div>}

      {purchaseStatus &&
        <div className='p-10 '>
          {userBroughtBook?.length > 0 ?
            userBroughtBook.map((item) => (
              <div className='flex justify-center'>
                <div className='border rounded border-white shadow p-5 bg-gray-300 max-w-5xl w-full'>
                  <div className='md:grid grid-cols-[4fr_1fr] gap-6 items-center'>
                    <div>
                      <h1 className='text-2xl font-bold mb-2'>{item?.title}</h1>
                      <p className='font-semibold mb-2'>{item?.author}</p>
                      <p className='text-blue-500 text-lg mb-3'>₹{item?.price}</p>
                      <p className="text-justify">{item?.abstract}</p>
                    </div>
                    <div className='flex justify-end'>
                      <img className='w-52 h-60 rounded shadow-lg' src={item?.imgUrl} alt="" />
                    </div>
                  </div>
                </div>
              </div>
            ))
            :
            <div className='flex justify-center flex-col items-center'>
              <img className='w-52' src="https://media.istockphoto.com/id/1415279435/vector/vector-no-books-or-reading-sign-on-white-background.jpg?s=612x612&w=0&k=20&c=Spru3oZp8rh0jYJ0QmUfBP8jqWtlXsf3FmGM2-EwSlY=" alt="" />
              <p className='text-2xl text-red-600 font-bold'>No Books Brought Yet..</p>
            </div>
          }
        </div>}
    </>
  )
}

export default Profile
