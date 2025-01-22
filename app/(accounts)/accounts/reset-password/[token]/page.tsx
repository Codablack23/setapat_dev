"use client"
import Spinner from "@/app/(home)/components/Spinner";
// import Link from "next/link";
import {useForm} from "../hooks/useForm";

interface URLData{
  params:{ 
    token:string | string[] | undefined | null
  }
}

export default function ResetPassword(urlData:URLData){
const token = urlData.params.token as string
const {
    newPassword,
    handleNewPasswordInput,
    confirmPassword,
    handleConfirmPasswordInput,
    contextHolder,
    loading,
    handleSubmit
} = useForm(token)

    return(
      <>
        {contextHolder}
        <section className="my-8 max-w-md mx-auto gap-3">
          <div>
            <form onSubmit={handleSubmit} className="border border-[#333333] rounded-md p-6">
                  <h3 className="font-bold text-4xl text-center mb-4">Reset Password</h3>

                  <div className="my-2 mt-12">
                      <label htmlFor="" className="px-4">New Pasword</label>
                      <input
                      value={newPassword}
                      onChange={handleNewPasswordInput}
                      type="password"
                      min={8}

                      className="w-full px-4 py-2 text-lg placeholder:text-lg rounded-md border border-gray-200" 
                      placeholder="Enter your new Password" />
                  </div>
                  <div className="my-4">
                      <label htmlFor="" className="px-4">Confirm Pasword</label>
                      <input
                      value={confirmPassword}
                      onChange={handleConfirmPasswordInput}
                      type="password"
                      min={8}
                      className="w-full px-4 py-2 text-lg placeholder:text-lg rounded-md border border-gray-200" 
                      placeholder="Confirm your new Password" />
                  </div>
                  <br />
                  <button type="submit" disabled={loading} className="w-full flex items-center justify-center text-center rounded-md p-2 bg-[#333333] text-lg text-white">
                  {loading
                  ?<Spinner/>
                  :"Submit"
                  }
                  </button>
              </form>
            </div>
        </section>
      </>
    )
}