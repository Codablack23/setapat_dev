"use client"
import Link from "next/link";
import {useState} from "react"

const reasons = [
    {slug:"no-pay",title:"I don't want to pay for this service"},
    {slug:"too-many-emails",title:"I receive too many emails"},
    {slug:"no-service",title:"I did not get the service I paid for"},
    {slug:"others",title:"Others"},
]

function SelectReason(){
  const [allReasons ,setReasons] = useState(["no-pay"])
  const handleCheck=(slug:string)=>{
    return()=>{
      if(allReasons.includes(slug)){
       setReasons(prev=>prev.filter(item =>item !== slug))
      }else{
        setReasons(prev=>[...prev,slug])
      }
    }
  }
  return(
    <ul>
       {reasons.map(reason=>{
         return (
         <li className="flex mb-2" key={reason.slug}>
            <input onChange={handleCheck(reason.slug)} className="mr-2 w-4 accent-gray-700" checked={allReasons.includes(reason.slug)} type="checkbox" ></input>
            <p className="text-sm font-bold">{reason.title}</p>
         </li>
         )
       })}
    </ul>
  )    
}


export default function Page(){
    return(
      <section className="my-8 gap-3 max-w-md mx-auto">
        <div>
        <form className="border border-gray-200  p-6">
           <h3 className="font-semibold text-2xl text-center mb-4 text-gray-900">Please state your reason for deactivation</h3>
           <div className="my-8">
            <SelectReason/>
           </div>
                  
           <Link href={"/profile"}>
           <button className="w-full rounded-md p-2 bg-gray-700 text-white my-4">Cancel</button>
           </Link>

           <Link href={"/accounts/delete-confirm"}>
           <button className="w-full rounded-md p-2 text-sm text-gray-700">Continue</button>
           </Link>
           
         </form>
        </div>
      </section>
    )
 }