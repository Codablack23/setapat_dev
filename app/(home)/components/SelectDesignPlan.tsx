import Link from "next/link";

export default function SelectDesignPlan(){
    return (
        <div className="select-design-container my-2 mb-4 md:mt-3 md:mb-8 text-center">
            <p className="text-xl max-w-[242px] font-normal lg:font-light lg:max-w-[880px] lg:text-5xl mt-[22px] mb-4 leading-5 mx-auto"> What are we <span className="font-black">designing</span> today? <br className="hidden lg:block" /> Pick a <span className="font-black lg:font-light">design type,</span> <span className="font-normal sm:font-black">let’s do this!</span></p>
            <div className="md:flex gap-4 w-full justify-center items-center">
                <div className="flex-1 mb-4 sm:mb-0">
                <Link href={"/design-plan/one-off/intro/"}>
                   <button className="font-regular h-12 md:h-[51px] w-full text-base sm:text-lg cursor-pointer hover:border hover:bg-white hover:border-setapat-black hover:shadow-md rounded-md bg-[#ffcc00] text-black">One-Off Plan</button>
                </Link>
                    <p className="text-sm sm:text-base font-light md:text-base tracking-tight">Plan for short term design projects</p>
                </div>
                <div className="flex-1">
                  {/* <Link href={"/design-plan/customized/intro/"}> */}
                   <button className="font-regular  h-12 md:h-[51px] text-base sm:text-lg w-full rounded-md bg-[#ffcc00]  text-black">Customized Plan <span className="text-yellow-400 ml-2 font-regular py-[4px] px-[10px] text-xs md:text-xs rounded-md text-center bg-[#333]">COMING SOON</span></button>
                   {/* </Link>   */}
                   <p className="text-sm sm:text-base font-light md:text-base tracking-tight">Plan for specific/project based design projects</p>
                </div>
             
            </div>
        </div>
    )
}