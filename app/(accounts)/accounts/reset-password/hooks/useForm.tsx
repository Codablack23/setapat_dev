import Accounts from "@/services/Accounts";
import { message, notification } from "antd";
import { ChangeEventHandler, FormEventHandler, useState } from "react";

// type NotificationType = "error" |"warning" | "success" | "destroy" | "info"


export function useForm(token:string){
    const [loading,setLoading] = useState(false)
    const [newPassword,setNewPasssword] = useState("")
    const [confirmPassword,setConfirmPassword] = useState("")

    const [api, contextHolder] = notification.useNotification();
    const openErrorNotification = (err:string,status:string,) => {
        api.error({
            message: (<p className="capitalize text-xl">{status}</p>),
            description: err,
            placement:"topRight",
        });
    }; 
    const openSuccessNotification = () => {
        api.success({
            message: (<p className="capitalize text-xl">Success</p>),
            description: "You have successfully reset your password you will be redirected to the login page",
            placement:"topRight",
        });
        setTimeout(()=>{
            window.location.assign("/accounts/login")
        },5000)
    };
    
    const handleNewPasswordInput:ChangeEventHandler<HTMLInputElement> = (e)=>{
        setNewPasssword(e.target.value)
    } 
    const handleConfirmPasswordInput:ChangeEventHandler<HTMLInputElement> = (e)=>{
        setConfirmPassword(e.target.value)
    }
    const handleSubmit:FormEventHandler<HTMLFormElement> =async(e)=>{
        e.preventDefault()
        if(newPassword !== confirmPassword){
            return message.error("Passwords do not match")
        }
        setLoading(true)
        const response = await Accounts.resetPassword(token,newPassword)
        setLoading(false)
        console.log(response)
        if(response.status ==="success"){
            return openSuccessNotification()
        }
        openErrorNotification((response.error_message as string),response.status)
    }

    return {
        newPassword,
        confirmPassword,
        handleConfirmPasswordInput,
        handleNewPasswordInput,
        contextHolder,
        loading,
        handleSubmit
    }
}