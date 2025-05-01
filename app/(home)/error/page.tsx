/** @format */

import Link from "next/link";
import React from "react";

const page = () => {
	return (
		<div className="lg:h-[100vh]">
			<div className="mx-auto flex pt-16 flex-col items-center justify-center">
				<div className="relative text-center flex-flex-col lg:gap-7">
					<div>
						<h1 className="text-[36px] lg:text-[66px] font-black">Oops!</h1>
					</div>
					<div className="lg:pt-7  mx-auto flex items-center justify-center">
						<p className="font-extralight w-[115px] lg:w-[266px] text-sm lg:text-[24px] text-center">
							Seems like we can’t find this page
						</p>
					</div>
					<div className="lg:w-[350px] flex items-center justify-center mx-auto">
						<img
							src="/404.svg"
							className="w-full absolute left-0 right-0 -top-10 -z-10 hidden lg:block"
						/>
					</div>
				</div>

				<div className="flex items-center justify-center mx-auto">
					<img
						src="/404mobile.svg"
						className="w-full px-[16px] lg:px-0 absolute left-0 right-0 top-24 -z-10 lg:hidden"
					/>
				</div>
				<div className="px-[16px] pt-[65px] lg:pt-0">
					<img
						src="/errorimg.svg"
						className=" w-[265px] lg:w-[362px] lg:h-[300px]"
					/>
				</div>

				<div className="lg:w-[450px] w-full px-[16px] mx-auto pt-[11px]">
					<Link href={"."} className="w-full">
						<button className="my-2 w-full text-black border font-normal border-gray-600 text-base lg:text-lg rounded-md py-2">
							Go Back to Homepage
						</button>
					</Link>
				</div>
			</div>
		</div>
	);
};

export default page;
