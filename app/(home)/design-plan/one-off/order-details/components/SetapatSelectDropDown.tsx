/** @format */

import ChevronDown from "@/app/icons/chevron-down";
import { ReactNode, useRef, useState } from "react";
import { Data } from "../../interfaces";

export interface SetapatDropdownOptions {
	value: string;
	label: ReactNode;
	render?: (options?: Data) => ReactNode;
	disabled?:boolean
}

interface DropDownProps {
	options: SetapatDropdownOptions[];
	disabled?: boolean;
	placeHolder?: string;
	addSpace?:boolean,
	value: string;
	selectOption: (value: string, record?: Data) => void;
}

export function SetapatSelectDropdown(props: DropDownProps) {

	const [isOpen,setOpen] = useState(false)

	const dropdownRef = useRef<HTMLUListElement>(null);
	const btnRef = useRef<HTMLButtonElement>(null);
	const { options, value, selectOption, placeHolder, disabled } = props;
	const currentValue = options.find((option) => option.value === value);

	const toggleDropdown = () => {
		dropdownRef.current?.classList.toggle("max-h-0");
		dropdownRef.current?.classList.toggle("max-h-screen");
		dropdownRef.current?.classList.toggle("overflow-hidden");
		dropdownRef.current?.classList.toggle("overflow-auto");
		btnRef.current?.classList.toggle("rotate-180");
		btnRef.current?.classList.toggle("rotate-0");
		setOpen(prev=>!prev)
	};

	function handleSelect(option: SetapatDropdownOptions) {
		return function () {
			selectOption(option.value, option);
			toggleDropdown();
		};
	}
	return (
		<div className={`relative ${isOpen && props.addSpace?"pb-[400px]":""}`}>
			<header
				onClick={disabled ? undefined : toggleDropdown}
				className={`gap-2 rounded-lg flex text-[14px] lg:text-[18px] items-center justify-between border ${
					disabled
						? "border-[#A8A8A8] cursor-not-allowed"
						: "sm:hover:bg-[#E3E3E3] border-[#333333] cursor-pointer"
				} w-full lg:h-[51px] h-[36px] pl-[14px] pr-6 lg:px-0 lg:pl-[14px] lg:pr-6 mt-[14px]`}>
				<div className="flex-1 sm:font-bold">
					<p
						className={`lg:text-[18px] text-[14px] leading-6 ${
							disabled ? "text-[#A8A8A8]" : "text-black"
						} `}>
						{currentValue
							? currentValue.label
							: placeHolder
							? placeHolder
							: "Select Resize Option"}
					</p>
				</div>
				<button disabled={disabled} ref={btnRef} className="rotate-0">
					<ChevronDown
						height={"10px"}
						width={"12px"}
						className="lg:hidden"
						fillColor={disabled ? "#A8A8A8" : ""}
					/>
					<ChevronDown
						height={"11.11px"}
						width={"18px"}
						className="hidden lg:block"
						fillColor={disabled ? "#A8A8A8" : ""}
					/>
				</button>
			</header>
			<ul
				ref={dropdownRef}
				className={
					"absolute z-[500] bg-[#E3E3E3] card w-full  max-h-0 overflow-hidden rounded left-0 top-[41px] lg:top-[52px]"
				}>
				{options.map((option) => (
					<li
						className={`lg:font-bold font-normal text-[14px] lg:text-lg ${
							option.disabled ? "text-[#A8A8A8] cursor-not-allowed" : ""
						} hover:text-white hover:bg-[#A8A8A8] border-b  border-[#A8A8A8] h-[36px] lg:h-[51px] px-3 lg:px-[14px] flex items-center`}
						onClick={option.disabled ? undefined : handleSelect(option)}
						key={option.value}>
						<div className="flex-1">
							{option.render ? option.render(option) : option.label}
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}
