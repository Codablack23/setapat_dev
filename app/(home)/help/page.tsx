"use client";
import Link from "next/link";
import Header from "./components/header";
import FaqIcon from "@/app/icons/faq";
import PrivacyIcon from "@/app/icons/privacy policy";
import TermsIcon from "@/app/icons/terms";
import RefundIcon from "@/app/icons/refund";
import FontsIcon from "@/app/icons/fonts&img";
import HelpIcon from "@/app/icons/help";
import CautionIcon from "@/app/icons/caution";
import RightIcon from "@/app/icons/right-icon";
import LinedTitle from "../profile/components/LinedTitle";

const helpLinks=[
    {id:1,
      href:"/help/faqs",
      title:"FAQs",
      Icon:FaqIcon
    },
    {id:2,
     href:"/help/privacy-policy",
     title:"Privacy Policy",
     Icon:PrivacyIcon
    },
    {id:3,
      href:"/help/terms-of-service",
      title:"Terms of Service",
      Icon:TermsIcon
    },
    {id:4,
      href:"/help/refund-policy",
      title:"Refund Policy",
      Icon: RefundIcon
    },
    {id:5,
      href:"/help/font-and-image-license",
      title:"Font and Image License",
      Icon:FontsIcon
    },
    {id:6,
      href:"/help/report",
      title:"Report an Issue",
      Icon:CautionIcon
    },
    {id:7,
      href:"/help/customer-support",
      title:"Customer Support",
      Icon: HelpIcon
    },
]

export default function Page(){
  return(
    <section className="mx-4 md:mx-auto min-h-[80vh]">
      <Header
       title="help"
      />
      <section className="max-w-[580px] mx-auto">
       <LinedTitle title="Get Help"/>
       <div className="">
        <ul className="">
            {helpLinks.map(link=>(
               <Link key={link.id} href={link.href}>
                 <li className="flex px-[14px] sm:px-[14px] gap-[7px] sm:gap-3 h-9 sm:h-[51px] mb-[7px] lg:hover:bg-[#333333] lg:hover:text-white transition-all text-sm md:text-lg items-center bg-gray-200 font-bold">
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
               </Link>
            ))}
        </ul>
       </div>
      </section>
    </section>
  )
}