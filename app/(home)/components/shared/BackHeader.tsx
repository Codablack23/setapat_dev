"use client";
import ArrowLeftIcon from '@/app/icons/arrow-left';
import {useRouter} from 'next/navigation'
import { ReactNode } from 'react';

interface HeaderProps{
    title:ReactNode,
    action?:()=>void
}
export default function BackHeader({title,action}:HeaderProps){
  const router = useRouter()
    const handleAction =()=>{
      if(action) return action();
      router.back()
    }

    return(
        <div className="flex items-center my-2">
          <button onClick={handleAction}>
            <ArrowLeftIcon/>
          </button>
          <p className="uppercase ml-8 text-sm text-setapat-black">{title}</p>
        </div>
    )
}

export  function BackHeader2({title,action}:HeaderProps){
    const router = useRouter()
    const handleAction =()=>{
      if(action) return action();
      router.back()
    }
    return(
        <div className="flex items-center w-full h-14 md:h-[51px]">
          <button onClick={handleAction} className="flex items-center w-12 h-12 gap-4">
            <ArrowLeftIcon className="w-12"/>
          </button>
          <span className="font-medium text-sm md:hidden">Back</span>
          <p className="uppercase ml-auto md:ml-8 text-sm sm:text-base text-end font-light text-setapat-black">{title}</p>
        </div>
    )
}
