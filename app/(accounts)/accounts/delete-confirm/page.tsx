"use client"
import Link from "next/link";

export default function Page(){
    return(
      <section className="my-8 max-w-md mx-auto gap-3">
        <div>
        <form className="border border-gray-200 p-6">
           <h3 className="font-semibold text-2xl text-center mb-4 text-gray-900">Please state your reason for deactivation</h3>
           
           <div className="text-center text-sm">
           <p>Remember you can always return to your profile and continue to order on Setapat</p>
           </div>
                  
           <Link href={"/profile"}>
           <button className="w-full rounded-md p-2 bg-gray-700 text-white my-4">Cancel</button>
           </Link>

           <Link href={"/accounts/return-logout"}>
           <button className="w-full rounded-md p-2 text-sm text-gray-700">Deactivate</button>
           </Link>
           
         </form>
        </div>
      </section>
    )
 }