import Accounts from "@/services/Accounts";
import { notification, message } from 'antd';
import { ChangeEventHandler, FormEventHandler, useState } from "react";

export function useForm(){
    const [email,setEmail] = useState("")
    const [loading,setLoading] = useState(false)
    
    const [api, contextHolder] = notification.useNotification();
    const openNotification = (err:string,status:string) => {
        api.error({
            message: (<p className="capitalize text-xl">{status}</p>),
            description: err,
            placement:"topRight",
        });
    };

    const handleEmailInput:ChangeEventHandler<HTMLInputElement>=(e)=>{
        setEmail(e.target.value)
    }
    const handleSubmit:FormEventHandler<HTMLFormElement> = async(e)=>{
        e.preventDefault();
        setLoading(true)
        const response = await Accounts.forgotPassword(email)
        setLoading(false)
        if(response.status === "success"){
            return window.location.assign("/accounts/forgot-password/success")
        }
        return  openNotification((response.message as string),response.status)
    }
    return {email,handleEmailInput,handleSubmit,loading,contextHolder}
}