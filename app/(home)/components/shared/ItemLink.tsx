import RightIcon from "@/app/icons/right-icon";
import { IconProps } from "@/lib/interfaces";
import link from "next/link";


interface Props{
    id: number;
    href: string;
    title: string;
    Icon: (props: IconProps) => JSX.Element;
}

export default function ItemLink(link:Props){
    return (
        <li className="flex px-[14px] sm:px-[14px] gap-[7px] sm:gap-3 h-9 sm:h-[51px] mb-[7px] sm:hover:bg-[#333333] sm:hover:text-white transition-all text-sm md:text-lg items-center bg-gray-200 font-bold">
        <span className="inline-flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
            <link.Icon className="md:hidden" height={"18px"} width={"18px"}/>
            <link.Icon className="hidden md:inline" height={"24px"} width={"24px"}/>
        </span>
        <p className="flex items-center font-medium text-xs sm:text-lg">{link.title}</p>
        <button className="ml-auto flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
          <RightIcon className="hidden md:inline" height={"24px"} width={"24px"} />
          <RightIcon className="md:hidden" height={"12px"} width={"12px"} />
        </button>
    </li>
    )
}