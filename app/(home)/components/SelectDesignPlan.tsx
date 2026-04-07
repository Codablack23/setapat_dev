/** @format */

import Link from "next/link";

export default function SelectDesignPlan() {
  return (
    <div className="my-2 mb-4 md:mt-[70px] max-w-[950px] mx-auto md:mb-8 text-center">
      <p className="text-xl max-w-[242px] font-normal lg:font-light lg:max-w-[900px] lg:text-[46px] lg:mt-[22px] -tracking-[0.25px] mb-4 leading-[20px] lg:leading-[50px] mx-auto">
        {" "}
        What are we <span className="font-black">designing</span> today?{" "}
        <br className="hidden lg:block" /> Select a{" "}
        <span className="font-black ">design type</span>
        {" or "}
        <span className="font-black ">plan,</span>{" "}
        <span className="">let’s do this!</span>
      </p>
      <div className="lg:flex gap-4 w-full justify-center items-center">
        <div className="flex-1 mb-4 sm:mb-0">
          <Link href={"/design-plan/one-off/intro/"}>
            <button className="font-regular h-12  w-full text-base sm:text-lg cursor-pointer hover:border hover:bg-white hover:border-setapat-black hover:shadow-md rounded-md bg-[#ffcc00] text-setapat-black">
              One-Off Plan
            </button>
          </Link>
          <p className="text-sm sm:text-base text-black font-light md:text-base tracking-normal">
            Plan for short term design projects
          </p>
        </div>
        <div className="flex-1">
          {/* <Link href={"/design-plan/customized/intro/"}> */}
          <button className="font-regular  h-12 text-base sm:text-lg w-full rounded-md bg-[#ffcc00]  text-setapat-black">
            Customized Plan{" "}
            <span className="text-yellow-400 ml-2 font-regular py-[4px] px-[10px] text-xs md:text-xs rounded-md text-center bg-[#333]">
              COMING SOON
            </span>
          </button>
          {/* </Link>   */}
          <p className="text-sm sm:text-base text-black font-light md:text-base tracking-normal">
            Plan for specific/project based design projects
          </p>
        </div>
      </div>
    </div>
  );
}
