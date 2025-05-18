"use client";
import {useRouter} from 'next/navigation'

interface HeaderProps{
    title:string
}
export default function BackHeader({title}:HeaderProps){
    const router = useRouter()
    return(
        <div className="flex items-center my-2">
          <button onClick={router.back}><i className="bi bi-arrow-left"></i></button>
          <p className="uppercase ml-8 text-xs font-semibold text-gray-700">{title}</p>
        </div>
    )
}