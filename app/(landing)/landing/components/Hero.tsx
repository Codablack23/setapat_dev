"use client";
import { Image } from "antd"
import Strip from "./Strip"
import Link from "next/link"
import FloatingActionBtn from "./FloatingActionBtn";
import TimeCountDown from "./TimeCountDown";
import WhatsappIcon from "../icons/whatsapp";

export default function HeroSection(){
    return(
        <section className="gray-img relative h-[690px] sm:h-[880px] md:h-[620px] lg:h-[650px]">
            <div className="main-container text-center md:text-left md:flex items-center main-container justify-between min-h-[650px]">
                <div className="flex-1 text-center md:text-left">
                    <div className="max-w-lg mx-auto mt-5 sm:mt-16 md:mt-[20px] md:mx-0">
                        <h1 className="text-6xl font-extrabold md:text-6xl lg:text-8xl text-secondary">Everyone</h1>
                        <h1 className="text-2xl font-light md:text-4xl text-secondary">Deserves A Share Of <br/>Quality Designs!</h1>
                        <div className="items-center gap-4">
                        <div>
                        <p className="text-[#333333] px-4 sm:px-0 font-regular py-5">Make orders, generate receipts, track orders, edit <br className="hidden md:block"/>orders, chat room and more</p>
                        <Link target="_blank" href={"https://wa.me/message/L42RAH5BAFGJA1"}>
                            <button className="text-[#333333] sm:text-black items-center bg-[#FFCC00] w-full rounded-md md:w-10/12 inline-flex text-center justify-center gap-[14px] h-[51px] font-normal sm:text-xl">
                                <span>Order a Design</span>
                                <WhatsappIcon/>
                            </button>
                        </Link>
                        </div>
                        <div className="my-4 text-center md:flex md:text-left">
                            <p className="font-bold">MVP Launches in</p>
                            <TimeCountDown/>
                        </div>
                        <Link href={"/accounts/create"}>
                            <button className="text-[#333333] sm:text-black border h-[51px] bg-white border-[#333333] sm:border-[#000000] w-full rounded-md md:w-10/12 inline-block text-center font-normal sm:text-xl">Get Started</button>
                        </Link>
                        </div>
                     
                      
                    </div>
                </div>
                <div className="flex-1 relative z-20 text-right md:mt-[80px] pt-10 lg:-mb-60">
                    <div className="mr-auto md:mr-0 w-[70%] sm:w-10/12 lg:w-11/12 ml-auto">
					 <Image
                     src="/images/Hero.png" 
                     className="z-20" 
                     alt="hero-image"
                     width={"100%"}
                     height={"100%"}
                     preview={false}
                    />
					</div>
                </div>
            </div>    
            <Strip
            title="Everyone Deserves A Share Of Quality Designs!"
            bgColorClass="bg-secondary"
            textColorClass="text-white"
            bottomClass="bottom-8"
			transformClass = "rotate-1"
            />   
            <Strip
            title="Lets Do it!"
            bgColorClass="bg-primary"
            textColorClass="text-secondary"
            bottomClass="bottom-1"
			transformClass = "-rotate-1"
			textSize="sm"
			fast
            />        
        </section>

    )
}
