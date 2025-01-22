"use client"
import Link from "next/link";
import {useForm} from "./hooks/useForm";
import Spinner from "@/app/(home)/components/Spinner";

export default function ForgotPassword(){
  
  const {email,handleEmailInput,handleSubmit,loading,contextHolder} = useForm()

    return(
      <>
        {contextHolder}
        <section className="my-8 max-w-md px-4 mx-auto gap-3">
          <div>
            <form onSubmit={handleSubmit} className="border border-[#333333] rounded-md p-6">
                  <h3 className="font-bold text-3xl text-center mb-4">Lost Password Reset</h3>
                  <div className="max-w-[300px] text-base font-medium mx-auto text-center">
                      <p >Forgotten your password?</p>
                      <p>Enter your email address below to begin the reset process.</p>
                  </div>
                  <div className="my-3 mt-12">
                      <label htmlFor="" className="text-[#A8A8A8] px-4 text-base">Email Address</label>
                      <input
                      value={email}
                      onChange={handleEmailInput}
                      type="email"
                      className="w-full px-4 py-2 text-xl font-light placeholde:font-light placeholder:text-lg rounded-md border border-gray-200" 
                      placeholder="Enter Your Email" />
                  </div>
                  <button type="submit" disabled={loading} className="w-full flex items-center justify-center text-center rounded-md p-2 bg-[#333333] text-lg text-white">
                  {loading
                  ?<Spinner/>
                  :"Submit"
                  }
                  </button>
                  <p className="text-gray-400 text-base text-center my-5">Not a member yet?<br /> <Link href={"/accounts/create"}><span className="font-semibold text-gray-700">Create an Account</span></Link></p>
              </form>
            </div>
        </section>
      </>
    )
}