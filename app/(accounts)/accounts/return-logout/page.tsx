"use client"
import Link from "next/link";

export default function LoginPage(){
    return(
      <section className="my-8 max-w-md mx-auto gap-3">
        <div>
        <div className="text-sm text-red-500 flex justify-around md:mr-32"><p>Your account has been deactivated</p></div>
        <form className="border border-gray-200 p-6">
           <h3 className="font-semibold text-2xl text-center mb-4 text-gray-900">Setapat remains the go to design hub for quality and affordability</h3>
           <div className="my-3">
              <label htmlFor="" className="font-semibold text-gray-700 text-sm">Email <span>*</span></label>
              <input type="email" className="w-full p-1 text-sm rounded-md border border-gray-200" placeholder="Enter Your Email" />
           </div> 
           <div className="my-3">
              <label htmlFor="" className="font-semibold text-gray-700 text-sm">Password <span>*</span></label>
             <div className="border border-gray-200 p-1 flex rounded-md w-full">
               <input type="text" className="outline-none w-10/12 text-sm" placeholder="Enter your Password" />
               <button className="ml-auto">
                 <i className="bi bi-eye-fill"></i>
               </button>
             </div>
           </div> 
           <div className="flex items-center justify-between text-xs my-3 mb-6">
             <div className="flex items-center">

               <input className="mr-2 h-4 w-4 accent-gray-700" type="checkbox" ></input>
               <p className="ml-1 text-gray-700 font-semibold">Remember Me</p>
             </div>
             <Link href={"/accounts/forgot-password"}><p className="italic text-gray-400">forgot password?</p></Link>
           </div>
           <button className="w-full rounded-md p-2 bg-gray-700 text-white">Login</button>
           <p className="text-gray-400 text-xs text-center my-5">Not a member yet? <Link href={"/accounts/create"}><span className="font-semibold text-gray-700">Create an Account</span></Link></p>

         </form>
        </div>
      </section>
    )
 }