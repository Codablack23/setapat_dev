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
          <button className="flex items-center" onClick={router.back}><BackIcon /><span className="text-sm md:text-base font-semibold block md:hidden">Back</span></button>
          <p className="uppercase ml-auto md:ml-24  text-sm md:text-base font-semibold text-[#333333]">{title}</p>
        </div>
    )
}