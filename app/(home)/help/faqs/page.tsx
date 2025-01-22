'use client';
import Link from "next/link";
// import Header from "../components/header";
import FaqIcon from "@/app/icons/faq";
import { BackHeader2 } from "../../components/shared/BackHeader";

const helpLinks=[
    {id:1,
        href:"/help/faqs",
        title:"FAQs",
        icon: <div className="h-[24px] w-[24px]"><FaqIcon/></div>
        },
]

export default function Page(){
    return (
        <section className="min-h-screen">
            <header className="mx-4">
                <BackHeader2 title={<p className="uppercase">FAQ<span className="lowercase">s</span></p>} />
            </header>
            <div  className="sm:my-8 max-w-[560px] md:mx-auto">
                <div>
                    <header className="px-[14px] h-14 sm:h-[51px] mx-4 md:mx-auto my-2 flex items-center bg-gray-200">
                        <p className="flex gap-4 justify-evenly items-center">
                        <FaqIcon/>
                        </p>
                        <p className="ml-4 text-sm md:text-18px font-bold">Frequently Asked Questions</p>
                    </header>
                    <ul className="bg-[#F0F0F0] px-4 py-3">
                        <li className="">
                            <div className="flex items-center justify-between">
                                <div className="flex-1"><p className="font-normal sm:font-medium text-sm md:text-lg">Question 1</p></div>
                                <div className="border-b max-w-[170px] border-[#838383] md:border-gray-[#838383]" style={{flex:2}} />
                            </div>
                            <h3 className="font-medium pb-4 leading-5 pt-[11px] sm:font-bold text-sm md:text-24px lg:text-3xl">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vitae
                                non dictum enim massa venenat is sit aenean amet, fringilla.
                                Dolor lacus. </h3>
                            <p className="text-[13px] leading-5 md:text-[24px] font-normal">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dignissimos fugiat fugit necessitatibus. Earum quae temporibus rem perspiciatis, maxime minus nesciunt!</p>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}