"use client"
import Link from "next/link"
import React, { useContext } from "react"
import { Image } from "antd"



export default function Navbar(){

    return (
      <nav className="sticky top-0 pt-12 pb-2 sm:py-10 bg-white" style={{zIndex:1000}}>
      <div className="flex items-center justify-center md:justify-between px-1 main-container">
        
          <div className={`flex flex-1 items-center justify-center`}>
           <Link href={"/"}>  
             <Image
               src="/icons/logo.svg"
               alt="menu"
               width={120}
               className="mt-2"
               preview={false}
               />
            </Link>
          </div>      
      </div>
      </nav> 
    )
}