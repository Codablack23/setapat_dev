"use client";

import Accounts from "@/services/Accounts";
import { notification } from "antd";
import { ReactNode, useState, FormEvent, ChangeEvent, FormEventHandler } from "react";

export default function useLoginForm(){
    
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
    setLoading(false)
    console.log(response)
    if(response.status !== "success"){
      openNotification((response.error_code || "Login Failed"),(response.error_message || "An error occurred in our servers please try again later"))
      return null
    }
    window.location.assign('/')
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