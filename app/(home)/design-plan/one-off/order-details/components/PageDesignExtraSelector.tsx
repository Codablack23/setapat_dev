/** @format */
import ChevronLeft from "@/app/icons/chevron-left";
import { v4 } from "uuid";
interface Props {
	disabled?: boolean;
	openSelector: () => void;
}

export default function PageDesignExtraSelector(props: Props) {
	const { disabled } = props;

	const toggleDropdown = () => {
		if (disabled) return;
		props.openSelector()
	};


	return (
		<div className={`relative`} key={v4()}>
			<header
				onClick={toggleDropdown}
				className={`gap-2 rounded-lg flex text-sm sm:text-base items-center justify-between border ${disabled
					? "border-[#A8A8A8] cursor-not-allowed"
					: "sm:hover:bg-[#E3E3E3] border-[#333333] cursor-pointer"
					} w-full h-[36px] lg:h-[51px] px-4 lg:px-[14px]`}>
				<div className="flex-1 sm:font-bold">
					<p
						className={`lg:text-[18px] text-[14px] leading-6 ${disabled ? "text-[#A8A8A8]" : "text-black"
							} `}>
						Select Page to Resize
					</p>
				</div>
				<button disabled={disabled} className="rotate-0 lg:pr-[8px]">
					<ChevronLeft
						height={"11.11px"}
						width={"18px"}
						className="lg:hidden"
						fillColor={disabled ? "#A8A8A8" : ""}
					/>
					<ChevronLeft
						className="hidden lg:inline-block"
						fillColor={disabled ? "#A8A8A8" : ""}
					/>
				</button>
			</header>
		</div>
		)
}
