'use client';
import Accounts from "@/services/Accounts";
import { ReactNode, useEffect, useState } from "react";
import { createContext } from "react";

interface UserData{
    [key:string]:any;
}
interface AuthContext{
    user:null | UserData,
    userDetail:null | UserData,
    setUser:(user:UserData)=>void;
    loading:boolean
}

export const AuthContext = createContext<AuthContext>({
    user:null,
    loading:true,
    setUser:(user:UserData)=>{},
    userDetail:null
})

export default function AuthContextProvider(props:{children:ReactNode}){
    const [user,setUser] = useState< UserData | null>(null)
    const [userDetail,setUserDetail] = useState<UserData | null>(null)
    const [loading,setLoading] = useState(true)

    useEffect(()=>{
        const getUser =async () => {
            const res =  await Accounts.getAuthState()
            setLoading(false)
            setUser(res.data?.user)
            setUserDetail(res.data?.userDetail)
        }
        getUser()
    },[])

  return (
    <AuthContext.Provider value={{user,loading,userDetail,setUser}}>
      {props.children}
    </AuthContext.Provider>
  )
}