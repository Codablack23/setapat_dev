"use client";

import React from 'react'
import Link from "next/link";
import {useSearchParams, usePathname} from "next/navigation";
import { useEffect, useState } from "react";


export default function Receipt ()  {
    const searchParams = useSearchParams();
    const modal = searchParams.get("modal");
    const pathname = usePathname();

  return (
    <>
    {modal && 
      <dialog className="fixed left-0 top-0 w-full h-full mt-10 bg-white bg-opacity-100 z-50 overflow-auto backdrop-blur flex justify-center items-center" >
    <div>
                    <Link href={pathname}>
                    <button type="button" className="right-0 top-0 relative">X</button>
                    </Link>

            <p>Hello</p>


    </div>
    </dialog>
    }
    </>
  )
}
