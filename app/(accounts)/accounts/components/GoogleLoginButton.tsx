"use client";
import { CredentialResponse, GoogleLogin } from "@react-oauth/google";

interface Props {
    title:"signin_with" | "signup_with" | "continue_with" | "signin" | undefined
    onSuccess:(credentialResponse:CredentialResponse)=>void
}

export default function GoogleLoginButton({title,onSuccess}:Props){

  return (

    <GoogleLogin
     text={title}
     onSuccess={onSuccess}
    />

    // <button type="button" onClick={()=>login()} className="w-full flex items-center gap-x-[7px] justify-center border border-[#707070] h-[51px] text-base md:text-lg font-medium sm:font-bold rounded-[7px]">
    //     <GoogleIcon />
    //      {title}
    // </button>
  )
}