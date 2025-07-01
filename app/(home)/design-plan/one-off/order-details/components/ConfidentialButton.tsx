/** @format */

import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox";

interface Props {
	confidential: boolean;
	setConfidential: (confidential: boolean) => void;
	togglePrompt: () => void;
	promptShown: boolean;
}

export default function ConfidentialButton(props: Props) {
	return (
		// ====>====>====> CONFIDENTIAL COMPONENTS ====>===>===>
		<div className="bg-[#E3E3E3] px-[10px] lg:px-[28px] flex h-6 sm:h-12 justify-between items-center">
			<div className="flex items-center justify-between w-full ">
				<div className="flex items-center gap-2 ">
					<SetapatCheckBox
						onClick={() => props.setConfidential(!props.confidential)}
						checked={props.confidential}
					/>
					<p className="font-normal lg:font-medium text-xs lg:text-base">
						Mark as Confidential
					</p>
				</div>

				{/* ===>===>===>====> MENU ACTION BUTTON ====>===>====> */}
				<button
					className="h-6 w-6 flex items-center justify-center"
					onClick={props.togglePrompt}>
					<i className="bi bi-three-dots hidden lg:block lg:text-3xl"></i>
					<i className="bi bi-three-dots lg:hidden text-2xl"></i>
				</button>
			</div>

			{/* MODALL */}
			<div className="">
				{/* ====>====>====> POP-UP BACKGROUND ===>====>====> */}
				<div
					className={`fixed helper ${
						props.promptShown ? "z-[1000] block" : "hidden"
					} top-0  left-0 w-full h-full bg-white sm:bg-[rgba(250,250,250,0.8)]`}></div>

				{/* ====>====>====>====> POP-UP DESIGN ====>====>====> */}
				<div
					className={` fixed z-[10001] w-full h-full flex items-center justify-center mx-auto top-0 bottom-0 right-0 left-0 sm:w-[350px] ${
						props.promptShown ? "translate-y-0" : "translate-y-[100%]"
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
