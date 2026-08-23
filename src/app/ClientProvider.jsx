"use client"
import { useAuthStore } from "@/store/useAuthStore"
// import authorizUser from "@/utils/authorizUser"
import { useLayoutEffect } from "react"

export function ClientProvider({children, userData}) {
    const setUser = useAuthStore(state => state.setUser)
    useLayoutEffect(() => {
        setUser(userData)
    },[userData, setUser])
    // const userDataa = authorizUser()
    // console.log('user data in client: ##',userDataa);
    
    return (
        <>{children}</>
    )
}
export default ClientProvider