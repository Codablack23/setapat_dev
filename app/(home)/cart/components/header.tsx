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
          {/* <button onClick={router.back}><i className="bi bi-arrow-left"></i></button> */}
          <p className="uppercase ml-auto md:ml-24 text-sm md:text-base  font-light sm:font-medium text-gray-700">{title}</p>
        </div>
    )
}