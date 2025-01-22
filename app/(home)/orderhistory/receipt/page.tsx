"use client";

import React from 'react'
import Link from "next/link";
import {useSearchParams, usePathname} from "next/navigation";
import { Image } from "antd"
import { useEffect, useState } from "react";
import SetapatLogo from '@/app/icons/setapat logo';
import PageSetupDisplay from '../../design-plan/one-off/components/PageSetupDisplay';


export default function Receipt ()  {
    const searchParams = useSearchParams();
    const modal = searchParams.get("modal");
    const pathname = usePathname();

  return (
    // <>
    // {modal && 
    //   <dialog className="fixed left-0 top-0 w-full h-full mt-10 bg-white bg-opacity-100 z-50 overflow-auto backdrop-blur flex justify-center items-center" >
    // <div>
    //                 <Link href={pathname}>
    //                 <button type="button" className="right-0 top-0 relative">X</button>
    //                 </Link>

    //         <p>Hello</p>


    // </div>
    // </dialog>
    // }
    // </>
    <div className='receipt-container px-4' >

        <div className='flex items-center justify-between mt-6 ' >
            <p className='font-bold md:text-base text-sm ' >Design order Receipt</p>        
            <Link href={"/"}>  
                <Image
                src="/icons/logo.svg"
                alt="menu"
                width={130}
                className="mt-2"
                preview={false}
                />
            </Link>
        </div>

       
        <div className="text-white md:text-base text-sm mt-7 w-full rounded-t-md bg-setapat-black flex items-center justify-between ">
            <p className="p-2 px-4" >ONE-TIME OFF PLAN</p>
            <p className="p-2 md:px-4  " >12 June 2022 | 09:45am</p>
        </div>

        <div className="w-full mt-4 flex items-center justify-between md:text-base text-sm ">
            <p className="font-bold" >Order Number: </p>
            <p className="font-bold" >SAOPBS1707230001</p>
        </div>

        <div className="w-full mt-4 flex items-center justify-between md:text-base text-sm ">
            <p className="font-bold" >Design Type/Package:</p>
            <p className="" >Flyer Design /Basic</p>
        </div>
        
        <div className="w-full mt-6 px-2 md:text-base text-sm ">
            <p className="font-bold" >Dimension:</p>
        </div>
        <div className='text-xs' >
            <PageSetupDisplay />
        </div>
        

        <div className="w-full mt-4 flex items-center justify-between md:text-base text-sm ">
            <p className="font-bold" >Design Type/Package:</p>
            <p className="" >Flyer Design /Basic</p>
        </div>

        <div className="w-full mt-4 flex items-center justify-between md:text-base text-sm ">
            <p className="font-bold" >Design Type/Package:</p>
            <p className="" >Flyer Design /Basic</p>
        </div>

        <div className="w-full px-6 py-2 mt-4 flex items-center justify-between md:text-base text-sm border  ">
            <p className="font-bold" >Flyer Design - <span className='font-bold' >Basic</span></p>
            <p className="" >N5000</p>
        </div>

        <div className="text-white md:text-base text-sm mt-20 w-full bg-setapat-black flex items-center justify-between ">
            <p className="p-2 px-4" >TOTAL</p>
            <p className="p-2 px-4 " >N5000</p>
        </div>
        
        <div className="md:text-base text-sm mt-2 pb-4 rounded-b-md  w-full bg-primary text-black ">
        {/* <div className="w-full pt-2 px-2 md:text-base text-sm ">
            <p className="font-normal text-right " >Flyer Design /Basic</p>
        </div> */}
        <div className="w-full px-2 pt-2 md:text-base text-sm ">
            <p className="font-bold" >Disclaimer:</p>
        </div>
        <div className='px-2 md:text-base text-sm text-justify '>
        <p>This is a reminder that any design orders you place with us 
            online are subject to our terms and conditions, please do
            ready our terms and conditions for more information. If you
            have any questions or concerns about your order, please
            contact us immediately. Thank you for choosing our design
            services.</p>
        </div>        
        </div>

        <div className="mt-2 w-full md:text-base text-sm flex gap-2 ">
            <button className="w-full bg-setapat-black p-2 rounded-md mt-4 mb-8 text-white">
                Save
            </button>
            <button className="w-full bg-primary p-2 rounded-md mt-4 mb-8 text-black" >
                Share
            </button>
        </div>
    </div>
  )
}
