import { Image } from "antd";
import Link from "next/link";

export default function NotFoundErrorPage(){
    return (
        <div className="max-w-[516px] my-10 mx-auto px-4">
            <div className="relative w-full text-center">
                <Image
                 src="/404mobile.svg"
                 preview={false}
                 className="w-full mx-auto lg:hidden"
                 alt="Not Found"
                /> 
                <Image
                 src="/404.svg"
                 preview={false}
                 alt="Not Found"
                 className="hidden w-full mx-auto lg:block"
                />
                <div className="absolute w-full text-center top-[32%] lg:top-0">
                    <p className="text-4xl font-black lg:text-8xl">Oops!</p>
                    <p className="text-sm lg:text-2xl font-extralight max-w-[130px] lg:max-w-[200px] mx-auto">Seems Like we can&apos;t find this Page</p>
                </div>
            </div>
            <div className="w-11/12 mx-auto mt-10 text-center lg:w-full">
                <Image
                 src="/errorimg.svg"
                 className="w-full mx-auto"
                 preview={false}
                 alt="Error Image"
                />
            </div>
            <Link href={"/"}>
                <button className="w-full h-12 mt-5 text-sm border border-black rounded-lg lg:text-base">Go Back To Homepage</button>
            </Link>
        </div>
    )
}