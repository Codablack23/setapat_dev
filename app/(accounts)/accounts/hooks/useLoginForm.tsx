"use client";

import { AuthContext } from "@/app/contexts/AuthContext";
import Accounts from "@/services/Accounts";
import { notification } from 'antd';
import { useRouter } from "next/navigation";
import { ReactNode, useState, ChangeEvent, FormEventHandler, useContext } from "react";

export default function useLoginForm(){
  const {setUser} = useContext(AuthContext)
  const router = useRouter();
  const [api, contextHolder] = notification.useNotification();

  const openNotification = (message:ReactNode,description:ReactNode) => {
    api.error({
      message,
      description,
      duration: 10,
    });
  };
  
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [passwordShown,setPasswordShown] = useState(false)
  const [loading,setLoading] = useState(false)

  function togglePasswordVisibility(){
      setPasswordShown(prev=>!prev)
  }

 
  const handleEmailInput = (e:ChangeEvent<HTMLInputElement>)=>{
     setEmail(e.target.value)
  }
  const handlePasswordInput = (e:ChangeEvent<HTMLInputElement>)=>{
     setPassword(e.target.value)
  }

  const handleSubmit:FormEventHandler<HTMLFormElement> = async(e)=>{
    e.preventDefault()
    setLoading(true)
    const response = await Accounts.login(email,password)
    if(response?.status !== "success"){
      openNotification(("Login Failed"),(response?.message || "An error occurred in our servers please try again later"))
      setLoading(false)
      return null
    }
    setUser(response.data.user)
    router.push('/')
  }

  return{
    email,
    password,
    loading,
    passwordShown,
    contextHolder,
    handleEmailInput,
    handlePasswordInput,
    togglePasswordVisibility,
    handleSubmit,
  }
}