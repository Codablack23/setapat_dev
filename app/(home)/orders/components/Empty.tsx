/** @format */

import { Image } from "antd";
import Link from "next/link";

export default function EmptyOrders() {
	return (
		<div>
			<div className="rounded-md bg-[#F0F0F0]">
				<header className="bg-[#707070] text-white flex items-center justify-center h-6 md:h-11 rounded-t-lg text-center uppercase text-xs sm:text-base">
					No Order
				</header>
				<div className="flex p-3 gap-[14px] lg:gap-4 px-[14px] lg:px-[20px]">
					<div className="lg:placeholder flex items-center lg:flex-[2]">
						<div className="relative lg:mt-[10px] border p-2 rounded-md bg-white border-[#A8A8A8] h-[166px] w-[166px] lg:w-[324px] lg:h-[300px]">
							<Image
								preview={false}
								src="/icons/order-image-placeholder.svg"
								className="object-scale-down max-w-full"
								height={"100%"}
								width={"100%"}
								alt="no-order"
							/>
						</div>
					</div>
					<div className="flex-1 lg:flex-[3]">
						<div className="sm:my-6">
							<p className="text-[#A8A8A8] font-bold text-[10px] sm:text-base">
								Order Number
							</p>
							<div className="p-2 h-[34px] sm:h-12 mb-2 flex bg-[#E3E3E3] rounded-md items-center justify-between">
								<div>
									<p className="text-[10px] text-[#A8A8A8] leading-4 sm:text-lg font-semibold">
										0000000000
									</p>
								</div>
								<button className="ml-[23px] h-6 w-6 ">
									<Image
										preview={false}
										height={"100%"}
										width={"100%"}
										src="/icons/copy.png"
										alt="copy"
									/>
								</button>
							</div>
							<p className="text-[#A8A8A8] text-sm font-bold mt-2 sm:mt-6">
								Design Brief
							</p>
							<p className="text-3xl sm:text-5xl font-light text-[#A8A8A8]">
								No Order!
							</p>
							<div className="flex gap-2 items-center my-1 sm:my-6">
								<button className="h-5 w-5 sm:h-8 sm:w-8">
									<Image
										src="/icons/download.png"
										className="object-cover"
										height={"100%"}
										width={"100%"}
										preview={false}
										alt="download"
									/>
								</button>
								<button className="h-5 w-5 sm:h-8 sm:w-8">
									<Image
										src="/icons/share.png"
										preview={false}
										className="object-cover"
										height={"100%"}
										width={"100%"}
										alt="share"
									/>
								</button>
								<button className="h-5 w-5 sm:h-8 sm:w-8">
									<Image
										src="/icons/edit.png"
										preview={false}
										className="object-cover"
										height={"100%"}
										width={"100%"}
										alt="edit"
									/>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className=" bg-[#F0F0F0] sm:hidden text-sm px-8 flex my-1 sm:my-4 justify-between p-2 w-full">
				<div className="text-center">
					<p className="font-bold">0</p>
					<p className="text-[9px]">Total Designs</p>
				</div>
				<div className="text-center">
					<p className="font-bold">₦0</p>
					<p className="text-[9px]">Total Payment</p>
				</div>
			</div>
			<Link href={"/design-plan/one-off"}>
				<button className="rounded-md px-4 hover:bg-[#F5F5F5] hover:text-[#1A1A1A] py-3 text-white my-8 w-[80%] block mx-auto bg-[#333333] text-sm sm:text-lg transition duration-300 ease-in-out">
					Order a <b>Design</b>
				</button>
			</Link>
		</div>
	);
}
