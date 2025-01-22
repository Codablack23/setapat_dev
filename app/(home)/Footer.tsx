"use client"
import Link from 'next/link'
import React from 'react'
import {Image} from 'antd'
import FacebookIcon from '../icons/facebook'
import InstagramIcon from '../icons/instagram'
import LinkedinIcon from '../icons/linkedin'

export default function Footer(){
    const date = new Date()
    const year = date.getFullYear()
    return (
        <div className="mt-40">
            <div className="border-t mx-4 max-w-[1124px] md:mx-auto border-[#A8A8A8] mb-4 md:mb-9"></div>
        <footer className="bg-[#333333] pt-12 sm:pt-8 pb-20 text-left text-[#E3E3E3] text-base md:text-lg w-full min-h-[520px] sm:min-h-[350px]">
          <div className="main-container">
            <div className="mb-4">
                <Image
                alt="Setapat Logo"
                src="/logo-light.png"
                width={"100%"}
                preview={false}
                className="max-w-[120px] sm:max-w-[150px] mx-auto md:mx-0"
                />
            </div>
           <div className="flex items-start justify-center md:justify-normal gap-4 md:gap-10 mb-10">
               <div className="flex-1 md:flex-[1]">
                   <ul className="w-full text-right md:text-left">
                    <li className="mb-3 md:mb-0">
                        <Link href={"/about"}>
                            <p className="text-xs sm:text-base">About Setapat</p>
                        </Link>
                    </li>
                    <li className="mb-3 md:mb-0">
                        <Link href={"/plans-pricing"}>
                            <p className="text-xs sm:text-base">Plans & Pricing</p>
                        </Link>
                    </li> 
                    <li className="mb-3 md:mb-0">
                        <Link href={"/design-types"}>
                            <p className="text-xs sm:text-base">Design Types & Categories</p>
                        </Link>
                    </li> 
                     <li className="mb-3 md:mb-0">
                        <Link href={"/help/font-and-image-license"}>
                            <p className="text-xs sm:text-base">Font & Image License</p>
                        </Link>
                    </li>   
                    <li className="hidden md:block">
                        <Link href={"/help/faqs"}>
                            <p className="text-xs sm:text-base">FAQs</p>
                        </Link>
                    </li>
                   </ul>
               </div>  
               <div className="md:flex items-start flex-1 md:flex-[3]">
               <div className="flex-1 md:flex-[2]">
                   <ul className="">
                   <li className="mb-3 md:mb-0 block md:hidden">
                        <Link href={"/help/faqs"}>
                            <p className="text-xs sm:text-base">FAQs</p>
                        </Link>
                    </li>
                    <li className="mb-3 md:mb-0">
                        <Link href={"/help/privacy-policy"}>
                            <p className="text-xs sm:text-base">Privacy Policy</p>
                        </Link>
                    </li>
                    <li className="mb-3 md:mb-0">
                        <Link href={"/help/terms-of-service"}>
                            <p className="text-xs sm:text-base">Terms of Service</p>
                        </Link>
                    </li> 
                   </ul>
               </div>
               <div className="flex-[3] hidden md:flex items-center gap-8">
                <p className="font-semibold">Connect with Us</p>
                <div className="flex gap-4 items-center">
                    <Link href={"/"}>
                      <p className="">
                        <FacebookIcon/>
                     </p>
                    </Link> 
                    <Link href={"https://www.instagram.com/setapatofficial/"}>
                      <p>
                        <InstagramIcon/>
                      </p>
                    </Link> 
                    <Link href={"https://x.com/setapatofficial?t=oLCG5vCNcdO78rFR8Wb47Q&s=35"}>
                      <p><i className="text-xl cursor-pointer bi bi-twitter"></i></p>
                    </Link>
                     <Link href={"https://www.linkedin.com/company/setapat/"}>
                      <p>
                        <LinkedinIcon/>
                      </p>
                    </Link>
                    
                </div>
               </div>
               </div>
           </div> 
           <div className="flex-[3] flex md:hidden justify-center items-center gap-4">
                <p className='text-sm sm:text-base font-semibold'>Connect with Us</p>
                <div className="flex items-center">
                    <Link href={"/"}>
                      <p className="mr-4"><FacebookIcon/></p>
                    </Link>
                    <Link href={"https://www.linkedin.com/company/setapat/"}>
                      <p className="mr-4"><LinkedinIcon/></p>
                    </Link>
                    <Link href={"https://www.instagram.com/setapatofficial/"}>
                      <p className="mr-4"><InstagramIcon/></p>
                    </Link> 
                    <Link href={"https://x.com/setapatofficial?t=oLCG5vCNcdO78rFR8Wb47Q&s=35"}>
                      <p className="mr-4"><i className="text-xl cursor-pointer bi bi-twitter"></i></p>
                    </Link>
                </div>
               </div>
           <div className="text-sm md:text-lg pt-10 text-center">
              <p className="">© Setapat {year}    |    All Rights Reserved</p>
           </div>
          </div>
        </footer>
        </div>
    )
}
