/** @format */

import CheckIconFilled from "@/app/icons/check";
import ThreeDotsHorizontalIcon from "@/app/icons/three-dots";

interface Props {
	confidential: boolean;
	togglePrompt?: () => void;
	promptShown?: boolean;
}

export default function ConfidentialButton(props: Props) {
	if (props.confidential) {
		return (
			<div className="bg-[#FC0101] lg:px-4 pl-3 pr-2 lg:pl-4 lg:pr-4 my-[7px] flex gap-3 items-center h-6 sm:h-12 text-white capitalize sm:font-semibold">
				<button className="flex items-center justify-center rounded">
					<CheckIconFilled className="hidden lg:block" />
					<CheckIconFilled className="lg:hidden" width={24} height={24} />
				</button>
				<p className="text-xs leading-6 sm:text-base font-medium">Marked as Confidential</p>
				<button className="ml-auto cursor-pointer" onClick={props.togglePrompt}>
					<ThreeDotsHorizontalIcon
						width={"20"}
						className="lg:hidden"
						fillColor="#ffffff"
					/>
					<ThreeDotsHorizontalIcon
						width={"26"}
						className="lg:block hidden"
						fillColor="#ffffff"
					/>
				</button>

				<div className="">
					{/* ====>====>====> POP-UP BACKGROUND ===>====>====> */}
					<div
						className={`fixed helper ${
							props.promptShown ? "modal-shown" : "modal-hidden"
						} top-0  left-0 w-full h-full bg-white sm:bg-[rgba(250,250,250,0.8)]`}></div>

					{/* ====>====>====>====> POP-UP DESIGN ====>====>====> */}
					<div
						className={` fixed w-full h-full flex items-center justify-center mx-auto top-0 bottom-0 right-0 left-0 sm:w-[350px] ${
							props.promptShown ? "modal-shown" : "modal-hidden"
						} helper top-0 right-0 text-left`}>
						<div className="px-4">
							{/* ===>====>====> POP-UP CLOSE BUTTON ICON ====>====>===> */}
							<button
								onClick={props.togglePrompt}
								className="ml-auto h-6 w-6 sm:h-8 sm:w-8 bg-setapat-black text-white rounded-full my-2 flex items-center justify-center">
								<i className="bi bi-x"></i>
							</button>

							{/* ====>====>===> POP-UP ITEMS ===>====>====> */}
							<div className="bg-[#333333] text-[20px] font-[400] h-[166px] lg:w-[539px] lg:h-[180px] p-2 text-white rounded-md px-[32px] lg:pt-[31px] md:pt-[18px]">
								<p className="my-2 py-2 w-10/12 border-b border-gray-100 text-[14px] lg:text-[20px] sm:text-base">
									Mark as Confidential
								</p>
								<p className="text-[14px] lg:text-[20px] leading-[18px] lg:leading-[26px]">
									Confidential Orders are classified design files that users
									restrict us permission to share on our site
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}
	return (
		<div className="bg-[#E3E3E3] px-4 sm:px-8 my-4 mb-[7px] sm:mb-8 flex gap-4 items-center h-6 sm:h-12 text-[#333333] capitalize font-semibold">
			<button className="h-[18px] w-[18px] sm:h-6 sm:w-6 rounded-[5px] border-2 border-black"></button>
			<p className="text-xs sm:text-base">Marked as Confidential</p>
			<button className="ml-auto">
				<ThreeDotsHorizontalIcon />
			</button>
		</div>
	);
}
