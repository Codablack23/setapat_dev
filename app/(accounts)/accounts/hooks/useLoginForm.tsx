"use client";

import { useAlert } from "@/app/contexts/Alert";
import { AuthContext } from "@/app/contexts/AuthContext";
import Accounts from "@/services/Accounts";
import { CredentialResponse } from "@react-oauth/google";
import { notification, message } from 'antd';
import { useRouter } from "next/navigation";
import { ReactNode, useState, ChangeEvent, FormEventHandler, useContext } from "react";

export default function useLoginForm() {
  const { setUser } = useContext(AuthContext)
  const { openAlert } = useAlert()
  const router = useRouter();
  const [api, contextHolder] = notification.useNotification();

  const openNotification = (message: ReactNode, description: ReactNode) => {
    api.error({
      message,
      description,
      duration: 10,
    });
  };

  const handleGoogleLogin = async (credRes: CredentialResponse) => {
    setLoading(true)
    try {
      const response = await Accounts.googleLogin(credRes.credential ?? "")
      if (response?.status !== "success" || !response.data.user) {
        throw new Error(response.message)
      }
      setUser(response.data.user)
      router.push('/')
    } catch (error) {
      openAlert({
        alertType: "error",
        message: ((error as Error)?.message || "An error occurred in our servers please try again later")
      })
    }
    finally {
      setLoading(false)
    }
  }

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordShown, setPasswordShown] = useState(false)
  const [loading, setLoading] = useState(false)

  function togglePasswordVisibility() {
    setPasswordShown(prev => !prev)
  }


  const handleEmailInput = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }
  const handlePasswordInput = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
  }

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      setLoading(true)
      const response = await Accounts.login(email, password)
      if (response?.status !== "success" || !response.data.user) {
        throw new Error(response.message)
      }
      setUser(response.data.user)
      router.push('/')
    } catch (error) {
      openAlert({
        alertType: "error",
        message: ((error as Error)?.message || "An error occurred in our servers please try again later")
      })
    } finally {
      setLoading(false)
    }
  }

  return {
    email,
    password,
    loading,
    passwordShown,
    contextHolder,
    handleEmailInput,
    handlePasswordInput,
    togglePasswordVisibility,
    handleGoogleLogin,
    handleSubmit,
  }
}