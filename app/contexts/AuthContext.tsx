'use client';
import Accounts from "@/services/Accounts";
import SocketProvider from "@/services/Socket";
import { ReactNode, useEffect, useState } from "react";
import { createContext } from "react";
import useNotification from "@/hooks/useNotification";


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
    const {context,getMessageNotication,getNotification} = useNotification()

    useEffect(()=>{
        const getUser =async () => {
            const res =  await Accounts.getAuthState()
            setLoading(false)
            setUser(res.data?.user)
            setUserDetail(res.data?.userDetail)
        }
        getUser()
    },[])

    useEffect(()=>{
        if(user){
          SocketProvider.connectUser(user.email,user.userId)
          SocketProvider.eventListener("connected user",(data)=>console.log(data))
          SocketProvider.eventListener("notify-user",getNotification)
          SocketProvider.listenToMessage(getMessageNotication)
        }
      },[user,getMessageNotication,getNotification])

  return (
    <AuthContext.Provider value={{user,loading,userDetail,setUser}}>
        {context}
      {props.children}
    </AuthContext.Provider>
  )
}