"use client";
import BackIcon from '@/app/icons/backarrow';
import {useRouter} from 'next/navigation'

interface HeaderProps{
    title:string
}
export default function Header({title}:HeaderProps){
    const router = useRouter()
    return(
        <div className="flex items-center my-4">
          <button className="flex items-center" onClick={router.back}><BackIcon /></button>
          <p className="uppercase ml-auto md:ml-24  text-sm md:text-base font-semibold text-gray-700">{title}</p>
        </div>
    )
}