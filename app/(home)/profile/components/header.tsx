"use client";
import ArrowLeftIcon from '@/app/icons/arrow-left';
import {useRouter} from 'next/navigation'

interface HeaderProps{
    title:string
}
export default function Header({title}:HeaderProps){
    const router = useRouter()
    return(
        <div className="flex items-center my-4">
          <button onClick={router.back}><ArrowLeftIcon/></button>
          <p className="ml-5 sm:hidden text-base">Back</p>
          <p className="hidden sm:inline uppercase ml-auto sm:ml-20 text-sm sm:text-base sm:font-semibold text-[#333333]">{title}</p>
        </div>
    )
}