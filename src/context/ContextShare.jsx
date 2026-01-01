import React, { createContext, useState } from 'react'

export const adminProfileUpdateContext = createContext("")
export const userProfileUpdateContext = createContext("")

function ContextShare({ children }) {
    const [adminProfileUpdateStatus, setAdminProfileUpdateStatus] = useState({})
    const [userProfileUpdateStatus, setUserProfileUpdateStatus] = useState({})
    
    return (
        <>
            <adminProfileUpdateContext.Provider value={{ adminProfileUpdateStatus, setAdminProfileUpdateStatus }}>
                <userProfileUpdateContext.Provider value={{ userProfileUpdateStatus, setUserProfileUpdateStatus }}>
                    {children}
                </userProfileUpdateContext.Provider>
            </adminProfileUpdateContext.Provider>
        </>
    )
}

export default ContextShare
