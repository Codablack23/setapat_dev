/** @format */

import Link from "next/link";

export default function SkipContainer() {
	return (
		<div className="mx-4">
			<div>
				<Link href={"/design-plan/one-off"}>
					<button className="w-full flex justify-center items-center hover:bg-transparent hover:border hover:border-black h-12 md:h-[51px] mt-2 text-base sm:text-lg rounded-md bg-primary">
						Skip
					</button>
				</Link>
				<p className="text-center font-light text-sm sm:text-lg">
					Plan for short term design projects
				</p>
			</div>
			<div className="my-2">
				<Link href={"/design-plan/customized"}>
					<button className="w-full h-12 md:h-[51px] justify-center flex items-center mt-2 gap-1 text-base sm:text-lg rounded-md bg-[#A8A8A8] text-white">
						Try Customized Plan{" "}
						<span className="ml-2 font-regular py-[4px] px-[10px] text-xs md:text-xs rounded-md text-center bg-[#333] text-[#A8A8A8]">
							COMING SOON
						</span>
					</button>
				</Link>
				<p className="text-center text-sm sm:text-base font-light ">
					Plan for specific/project based design projects
				</p>
			</div>
			<div className="my-[36px]">
				<Link href={"/design-plan/customized"}>
					<button className="text-[#707070] text-[14px] md:text-xl w-full py-3 my-2 rounded-md ">
						<span className="font-bold">Compare Plans</span> Here
					</button>
				</Link>
			</div>
		</div>
	);
}
