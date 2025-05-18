"use client";
import { app } from "@/app/firebaseConfig";
import FirebaseService from "@/services/FirebaseService";
import { User, onAuthStateChanged,getAuth } from "firebase/auth";
import { ReactNode, createContext, useEffect, useState } from "react";

interface Data{
    [key:string]:any
}
interface ContextProvider{
  children:ReactNode
}
interface UserContext{
    user:User | Data | null,
    setUser?:(user:User | Data | null) => void,
    loading?:boolean
}

export const UserContext = createContext<UserContext>({
    user:null,
})

export default function UserContextProvider(props:ContextProvider){
    const [user,setUser] = useState<User|Data|null>(null)
    const [loading,setIsLoading] = useState(true)

    useEffect(()=>{
        const  auth = getAuth(app)
        onAuthStateChanged(auth, async(user)=>{
          //  console.log(user)
           if(user){
            try {
                const res = await FirebaseService.getData(user.uid)
                if(res.status === "success"){
                    setUser({
                      email:res.data?.email,
                      firstName:res.data?.firstName,
                      lastName:res.data?.lastName,
                      phoneNumber:res.data?.phoneNumber,
                      photoURL: res.data?.photoURL,
                      userId:res.data?.userId,
                      ...res.data
                     })
                }else{
                    setUser(null)
                    setIsLoading(false)
                }
            } catch (error) {
              // console.log(error)
              setUser(null)  
              setIsLoading(false)
            }
           }else{
             setUser(null)
             setIsLoading(false)
           }
           setIsLoading(false)
        },(error)=>{
          console.log(error)
          setUser(null)
          setIsLoading(false)
        })
    },[])

    return (
    <UserContext.Provider value={{user,setUser,loading}}>
      {props.children}
    </UserContext.Provider>
    )
}