"use client"
import { Image } from 'antd'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import Strip from './components/Strip'
import Countdown from 'react-countdown'
import WhatsappIcon from './icons/whatsapp'

interface Props{
    shownstrip:boolean
}

export default function Footer(props:Props){
    const date = new Date()
    const year = date.getFullYear()
    return (
        <section className="bg-black relative text-white min-h-[83vh]">
           {props.shownstrip ?
            <Strip
            title="Everyone Deserves A Share Of Quality Designs!"
            bgColorClass="bg-white"
            textColorClass="text-secondary"
            bottomClass="-top-7 relative"
            zIndexClass='z-[1100]'
           />
           :null}
           <div className="main-container">
            <div className="pt-10 md:pt-0">
              <Image preview={false} className="max-w-[100px] md:max-w-[200px]" src="/setapat-logo.svg" alt=""/>
            </div>
            <div className="items-start gap-16 pt-6 md:flex">
                  <div className="text-left flex3">
                    <p className="text-base font-extralight" >Setapat Systems is a service based company developing a web-based graphic and<br/> design platform offering design services, and its deliverables. We’re on a mission to help individuals and businesses of any scale have access to quality designs and its deliverables quickly and easily with a range of affordable design packages.<br/><br/>
                       Our ultimate goal is echoed in our vision which is to help people and businesses throughout the world design better, faster, and accomplish more. We offer access to a quick well structured platform that helps foster brand/business growth, promote style, maintain branding, track orders; expenses, receipts, explore samples, get urgent orders, and more.
                     </p>
                   </div>
                   <div className="my-10 text-center flex2 md:my-0 md:text-left" >
                       <Link href="https://app.setapat.com/accounts/login" className="inline-block w-full p-2 text-center text-black rounded-md bg-primary">
                          <span>Order a design</span>
                          <WhatsappIcon/>
                       </Link>
                       <div className="flex items-center justify-center gap-6 my-4 mt-10 md:justify-start">
                         <p className="text-sm font-bold text-red md:text-xl">Connect with us</p>
                         <div className="flex items-center gap-5 ">
                             <Link href="#"  className=" hidden md:block h-[20px] w-[20px] md:h-[24px] md:w-[24px] "><Image preview={false} className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] " src="/facebook.svg" alt=""/></Link>
                             <Link target='_blank' href="https://www.instagram.com/setapatofficial/" className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] "><Image preview={false} className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] " src="/instagram.svg" alt=""/></Link>
                             <Link target='_blank' href="https://x.com/setapatofficial?t=oLCG5vCNcdO78rFR8Wb47Q&s=35" className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] "><Image preview={false} className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] " src="/twitter.svg" alt=""/></Link>
                             <Link target='_blank' href="https://www.linkedin.com/company/setapat/" className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] "><Image preview={false} className="h-[20px] w-[20px] md:h-[24px] md:w-[24px] " src="/linkedin.svg" alt=""/></Link>
                         </div>
                       </div>
                       <div className="flex justify-center gap-2 my-4 mt-10 md:justify-normal sitems-start md:gap-4">
                        <div className=" w-[28px] h-[28px] md:h-[40px] md:w-[40px]">
                        <Image
                        src='/icons/geo.png'
                        alt='geo'
                        width={28}
                        height={28}
                        preview={false}
                        />
                        </div>
                        <p className="text-sm font-light text-center md:text-base md:text-left"><span className="font-semibold">Setapat HQ</span> - 27 Sars Rd, Oppt Big Treat, Rukpokwu, Portharcout, Nigeria.</p>
                       </div> 
                       <div className="flex items-center justify-center gap-4 my-4 mt-6 md:justify-normal">
                       <div className="w-8 h-8">
                       <Image
                        src='/icons/phone.png'
                        alt='phone'
                        width={"100%"}
                        preview={false}
                        />  
                       </div>
                       <div className="w-8 h-8">
                       <Image
                        src="/icons/whatsapp-white.png"
                        alt='whatsapp'
                        className="w-10 h-10"
                        width={"100%"}
                        preview={false}
                        />
                       </div>
                        <p className="font-light"> +234 7085820104</p>
                       </div>
                   </div>
               </div>
            <div className="flex justify-center mt-20" >
                <p>c Setapat {year}   |   All Rights Reserved</p>
            </div> 
          </div>
         </section>
    )
}