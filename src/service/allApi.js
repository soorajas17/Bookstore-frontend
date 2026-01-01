import { commonAPI } from "./commonApi"
import { serverURL } from "./serverURL"

// registerApi
export const registerApi = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/register`, reqBody)
}
// loginApi
export const loginApi = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/login`, reqBody)
}

// googleLogin
export const googleLoginApi = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/google-login`, reqBody)
}

// api to get home books
export const getHomeBooksApi = async () => {
    return commonAPI("GET", `${serverURL}/home-books`)
}

// get all jobs
export const getAllJobsApi = async (searchKey) => {
    return commonAPI("GET", `${serverURL}/all-jobs?search=${searchKey}`)
}


// ------------User-----------------
// addBook
export const addBookApi = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${serverURL}/add-book`, reqBody, reqHeader)
}

// api to get all book-server
export const getAllUserBookApi = async (reqHeader, searchKey) => {
    return commonAPI("GET", `${serverURL}/all-users-book?search=${searchKey}`, "", reqHeader)
}

// get a particular book (view book)
export const getASpecificBookApi = async (id) => {
    return commonAPI("GET", `${serverURL}/view-book/${id}`)
}

// get all user added book
export const getAllUserAddedBookApi = async (reqHeader) => {
    return commonAPI("GET", `${serverURL}/all-user-added-books`, "", reqHeader)
}

// get all user brought book
export const getAllUserBroughtBookApi = async (reqHeader) => {
    return commonAPI("GET", `${serverURL}/all-user-brought-books`, "", reqHeader)
}

// api to delete a book
export const deleteABookApi = async (id) => {
    return commonAPI("DELETE", `${serverURL}/delete-book/${id}`)
}

// api to add job application
export const addApplicationApi = async (reqBody, reqHeader) => {
    return commonAPI("POST", `${serverURL}/add-application`, reqBody, reqHeader)
}

// api to make payment
export const makePaymentApi = async (reqBody, reqHeader) => {
    return commonAPI("PUT", `${serverURL}/make-payment`, reqBody, reqHeader)
}


// -------------------admin-------------------------------------

// get all books
export const getAllBooksApi = async () => {
    return commonAPI("GET", `${serverURL}/all-books`)
}

// get to approve book
export const approveBookApi = async (id) => {
    return await commonAPI("PUT", `${serverURL}/approve-book/${id}`)
}

// get all users
export const getAllUsersApi = async (reqHeader) => {
    return await commonAPI("GET", `${serverURL}/all-users`, "", reqHeader)
}

// add jobs
export const addJobApi = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${serverURL}/add-job`, reqBody, reqHeader)
}

// delete job
export const deleteJobApi = async (id) => {
    return await commonAPI("DELETE", `${serverURL}/delete-job/${id}`)
}

// getAll application
export const getAllApplicationApi = async () => {
    return await commonAPI("GET", `${serverURL}/all-application`)
}

// update profile
export const editProfileApi = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${serverURL}/edit-profile`, reqBody, reqHeader)
}
