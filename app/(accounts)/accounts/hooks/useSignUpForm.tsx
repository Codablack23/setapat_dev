import { getCountries } from "@/services/Contentful";
import { notification } from 'antd';
import { ReactNode, useContext, useEffect, useState } from "react";
import * as Yup from "yup";
import Auth from "@/services/Auth";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/app/contexts/AuthContext";
import { CredentialResponse } from "@react-oauth/google";
import { useAlert } from "@/app/contexts/Alert";

interface CountryCodes {
    value: string,
    label: string,
    cc: string,
    call_code: string
}

interface FormValues {
    firstName: string,
    lastName: string,
    email: string,
    password: string,
    confirmPassword: string,
    phone: string
}

export default function useSignUpForm() {

    const { openAlert } = useAlert()

    const { setUser } = useContext(AuthContext)
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const [loading, setLoading] = useState(true)
    const [options, setOptions] = useState<CountryCodes[]>([{
        value: "+234",
        label: "+234",
        call_code: "+234",
        cc: "NGA",
    }])

    const initialValues = {
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        phone: "",
    }

    const [call_code, setCallCode] = useState("+234")
    const handleSelectCallCode = (value: string,) => {
        setCallCode(value)
    }
    const handleSubmit = async (values: FormValues) => {
        setIsLoading(true)
        try {
            const res = await Auth.register({
                email:values.email,
                password:values.password,
                firstname:values.firstName,
                lastname:values.lastName,
                phone_number: `${call_code}${values.phone}`,
            })

            if (!res) {
                throw new Error("An error occured in our servers please try again later")
            }

            if (res.status != "success" || !res.data?.user) {
                throw new Error(res.message ?? "An error occured in our servers please try again later")
            }

            setUser(res.data.user)
            localStorage.setItem("SETAPAT_AUTH_TOKEN", res.data.token)
            router.push("/accounts/onboarding")
        } catch (error) {
            openAlert({
                alertType: "error",
                message: (error as Error).message ?? "An error occured in our servers please try again later"
            })
        }
        finally {
            setIsLoading(false)
        }

    }

    const handleGoogleSignup = async (credRes: CredentialResponse) => {
        setIsLoading(true)
        try {
            const response = await Auth.googleLogin(credRes.credential ?? "")
            if (response?.status !== "success" || !response.data.user) {
                openAlert({
                    alertType: "error",
                    message: (response?.message || "An error occurred in our servers please try again later")
                })
                return null
            }
            setUser(response.data.user)
            localStorage.setItem("SETAPAT_AUTH_TOKEN", response.data.token)
            router.push("/")

        } catch (error) {
            setIsLoading(false)
            openAlert({
                alertType: "error",
                message: (error as Error).message ?? "An error occured in our servers please try again later"
            })
        }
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


    useEffect(() => {
        const getCountryData = async () => {
            const res = await getCountries()
            setLoading(false)

            if (res.status === "success" || res.status === 200) {

                const nonEmptyCountres = res.data.filter((d: any) => d.idd)
                const rearrangedData = nonEmptyCountres.map((d: any) => ({
                    call_code: `${d.idd.root}${d.idd.suffixes ? d.idd.suffixes.join("") : ""}`,
                    cc: d.cca3
                }))
                const countryOptions = rearrangedData.map((d: any) => ({
                    value: `${d.call_code}`,
                    label: `${d.call_code}`,
                    call_code: `${d.call_code}`,
                    cc: d.cc
                }))
                setOptions(countryOptions)
            }
        }
        getCountryData()
    }, [])

    return {
        loading: isLoading,
        initialValues,
        validationSchema: validationSchema,
        loadingCountryCode: loading,
        options,
        callCode: call_code,
        handleSelectCode: handleSelectCallCode,
        handleGoogleSignup,
        handleSubmit,
    }

}