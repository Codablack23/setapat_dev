"use client"
import {Checkbox} from "antd"
import Link from "next/link";

export default function Page(){
    return(
      <section className="my-8 grid lg:grid-cols-8 md:grid-cols-2 gap-3">
        <div>
        <form className="border border-gray-200 md:w-9/12 p-6">
           <h3 className="font-semibold text-2xl text-center mb-4 text-gray-900">Confirm Your Account</h3>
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
        
           <Link href={"/accounts/delete-reasons"}>
             <button className="w-full rounded-md p-2 bg-gray-700 text-white my-4">Confirm</button>
            </Link>
           
         </form>
        </div>
      </section>
    )
 }