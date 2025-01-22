import { getCountries } from "@/services/Contentful";
import { notification } from 'antd';
import { ReactNode, useEffect, useState } from "react";
import * as Yup from "yup";
import Accounts from "@/services/Accounts";
import { useRouter } from "next/navigation";

interface CountryCodes{
  value:string,
  label:string,
  cc:string,
  call_code:string
}

interface FormValues{
  firstName:string,
  lastName: string,
  email: string,
  password: string,
  confirmPassword: string,
  phone:string
}

export default function useSignUpForm(){
    const router = useRouter
    const [isLoading,setIsLoading] = useState(false)
    const [loading,setLoading] = useState(true)
    const [options,setOptions] = useState<CountryCodes[]>([{
        value:"+234",
        label:"+234 NGA",
        call_code:"+234",
        cc:"NGA",
    }])
    
    const initialValues = {
        firstName:"",
        lastName:"",
        email:"",
        password:"",
        confirmPassword:"",
        phone:"",
    }

    
    const [call_code,setCallCode] = useState("+234")
    const handleSelectCallCode=(value:string,)=>{
        setCallCode(value)
    }
    const [api, contextHolder] = notification.useNotification();

    const openNotification = (message:ReactNode,description:ReactNode) => {
        api.error({
        message,
        description,
        duration: 10,
        });
    };
    const handleSubmit = async (values:FormValues)=>{
        setIsLoading(true)
        const res = await Accounts.register({
            ...values,
            phoneNumber:`${call_code}${values.phone}`,
        })

        if(res.status == "success"){
            window.location.assign("/accounts/onboarding")
            return;
        }
        if(res.errors){
            openNotification("Account creation Failed",res.errors[0].msg)
            return;
        }
        openNotification("Account creation Failed",res.error_message || res.message)

        setIsLoading(false)
    }


    const validationSchema = Yup.object().shape({
        firstName: Yup.string()
        .min(2, 'Name must be minimum 2')
        .max(100, 'Name must not be more than 100 characters')
        .required('Name is required'), 
        lastName: Yup.string()
        .min(2, 'Last Name must be minimum 2')
        .max(100, 'Last Name must not be more than 100 characters')
        .required('Last Name is required'), 
        phone: Yup.string()
        .min(9, 'Phone Number must be minimum 9')
        .max(20, 'Phone Number must not be more than 20 digits')
        .required('Phone Number is required'),
        email: Yup.string()
        .email('Invalid email')
        .required('Email is required'),
        password: Yup.string()
        .min(8, 'Password must be at least 8 characters')
        .required('Password is required'),
        confirmPassword: Yup.string()
        .oneOf([Yup.ref('password')], 'Passwords must match')
        .required('Confirm Password is required'),
    })


    useEffect(()=>{
        const getCountryData = async ()=>{
        const res = await getCountries()
        setLoading(false)

        if(res.status === "success" || res.status === 200){

            const nonEmptyCountres = res.data.filter((d:any)=>d.idd)
            const rearrangedData = nonEmptyCountres.map((d:any)=>({
                    call_code:`${d.idd.root}${d.idd.suffixes?d.idd.suffixes.join(""):""}`,
                    cc:d.cca3
            }))
            const countryOptions = rearrangedData.map((d:any)=>({
                value:`${d.call_code}`,
                label:`${d.call_code} ${d.cc}`,
                call_code:`${d.call_code}`,
                cc:d.cc
            }))
            setOptions(countryOptions)
        }
        }
        getCountryData()
    },[])

    return {
        contextHolder,
        loading:isLoading,
        initialValues,
        validationSchema:validationSchema,
        loadingCountryCode:loading,
        options,
        callCode:call_code,
        handleSelectCode:handleSelectCallCode,
        handleSubmit,
    }

}