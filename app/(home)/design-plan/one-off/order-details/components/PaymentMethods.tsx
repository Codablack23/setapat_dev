/** @format */

import { Image, Space, Input } from "antd";

export default function PaymentMethods() {
	return (
		<>
			<div className="mb-4 max-w-full px-[14px] lg:max-w-[100%] mx-auto">
				<p className="my-2 text-xs lg:text-base">Use A Voucher</p>
				<Space.Compact style={{ width: "100%" }}>
					<Input
						placeholder="Enter Voucher Code"
						className="text-[10px] lg:text-lg"
					/>
					<button className="bg-gray-300 text-white text-sm sm:text-base px-8 rounded-r-md py-1">
						Apply
					</button>
				</Space.Compact>
			</div>

			<div className="max-w-[242px] lg:max-w-[83.33%] lg:pt-[43px] mx-auto mt-6 hidden lg:block">
				<div className="flex items-center my-4 gap-4 w-full mx-auto">
					<div className="sm:h-16 rounded-md flex items-center justify-center gap-[15px] mx-auto">
						<div className="lg:w-[147px]  lg:h-[96px] shadow-md mx-auto flex items-center justify-center rounded-[7px]">
							<Image
								alt="flutterwave"
								height={"95px"}
								width={"96px"}
								preview={false}
								className="rounded-md object-cover"
								src="/flutterwave-logo.svg"
							/>
						</div>
						<p className="text-[#A8A8A8] italic ml-auto text-xs">
							Payment secured by Flutterwave
						</p>
					</div>
				</div>
			</div>
		</>
	);
}
