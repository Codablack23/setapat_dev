"use client"
import { AuthContext } from "@/app/contexts/AuthContext"
import { Image } from "antd"
import Link from "next/link"
import React, {useContext } from "react"


export default function Navbar(){
    const {user} = useContext(AuthContext)
    return (
     <header className={`card z-[50] top-0 sticky  bg-white `}>
       <div className={`flex  h-16 main-container items-center  bg-white ${user?"justify-between":"justify-center"}`}>
        <Link href={"/"}>
          <Image
          src="/setapat-logo-light.svg" 
          width={"100px"}
          alt="logo"
          preview={false}
          />
        </Link>
        {user?
          (<div className="flex items-center">
           <Link href={"/profile"}>
               {/* <i className="mr-5 text-xl font-medium cursor-pointer bi bi-cart3"></i> */}
               <Image
                src="/images/person.svg"
                alt="profile-image"
                width={"30px"}
                height={"30px"}
                preview={false}
                />
           </Link>  
         </div>
         ):null}
       </div>
    </header> 
    )
}
export function Navbar2(){
    const user = false
    return (
     <header className={`card z-[50] top-0 sticky  bg-white `}>
       <div className={`flex  h-16 main-container items-center  bg-white ${user?"justify-between":"justify-center"}`}>
        <Link href={"/"}>
          <Image
          src="/setapat-logo-light.svg" 
          width={"100px"}
          alt="logo"
          preview={false}
          />
        </Link>
        {user?
          (<div className="flex items-center">
           <Link href={"/profile"}>
               {/* <i className="mr-5 text-xl font-medium cursor-pointer bi bi-cart3"></i> */}
               <Image
                src="/images/person.svg"
                alt="profile-image"
                width={"30px"}
                height={"30px"}
                preview={false}
                />
           </Link>  
         </div>
         ):null}
       </div>
    </header> 
    )
}