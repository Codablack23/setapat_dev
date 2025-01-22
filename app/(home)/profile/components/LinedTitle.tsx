import { ReactNode } from "react"

interface Props{
    title:ReactNode
}

export default function LinedTitle(props:Props){
    return (
        <div className="flex items-center h-14 justify-between">
            <div className="flex-1"><p className="text-sm sm:font-medium md:text-xl">{props.title}</p></div>
            <div className="border-b flex-1 border-[#838383] md:border-gray-[#838383] max-w-[170px] sm:max-w-[255px]"></div>
        </div>
    )
}