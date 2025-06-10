"use client";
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

    

    return (
    <UserContext.Provider value={{user,setUser,loading}}>
      {props.children}
    </UserContext.Provider>
    )
}