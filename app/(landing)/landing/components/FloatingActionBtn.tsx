import { Image } from "antd";
import Link from "next/link";

export default function FloatingActionBtn(){
   return (
    <div className="md:text-center my-2 md:my-0 flex justify-center md:justify-start items-center">
    <div className="message md:min-w-[300px] italic shadow-md bg-white">
       <p>Order a <span className="font-semibold not-italic">Design</span> Here</p>
    </div>
    {/* <button className="message-arrow"></button> */}
    <div className="message-arrow"></div>
    <Link href={"https://wa.me/message/L42RAH5BAFGJA1"}>
        <button className="h-[50px] inline-block w-[50px] md:h-[60px] md:w-[60px]">
            <Image className="w-full" src="/icons/whatsapp-icon.png" alt="whatsapp icon" preview={false}/>
        </button>
    </Link>
   </div>
   )
}