/** @format */

"use client";
import ChevronDown from "@/app/icons/chevron-down";
import { designTypes } from "@/app/constants";
import { useState } from "react";
import { DesignTypeModalProps, DesignTypeProps } from "@/lib/interfaces";
import ChevronDownIconMobile from "@/app/icons/chevrondownicon";

function DesignTypeOption(props: DesignTypeProps) {
	const { designType, togglePopUp, handleSelectDesignType } = props;

	const handleSelect = () => {
		handleSelectDesignType(designType.name);
		togglePopUp();
	};
	return (
		<div
			onClick={handleSelect}
			className={`lg:h-[51px] h-[36px] lg:px-[14px] cursor-pointer border-y flex border-[#E3E3E3] hover:bg-[#A8A8A8] hover:text-white items-center justify-between  text-sm font-bold`}>
			<p className="font-[400] text-[14px] lg:font-bold lg:text-[18px]">
				{designType.name}
			</p>
		</div>
	);
}

function DesignTypeModal(props: DesignTypeModalProps) {
	return (
		<div className="fixed top-0 z-[900] mx-auto lg:mx-0 px-0 left-0 w-full overflow-auto h-full">
			<div className="bg-white fixed z-[899] top-0 left-0 w-full h-full"></div>

			<div className="main-container mt-[130px] lg:mt-[155px]">
				<div className="lg:flex lg:gap-4 sm:my-8">
					<div className="w-full">
						<div className="relative mx-auto lg:px-0 lg:pr-0 pl-[14.5px] md:pl-0 lg:ml-[24px] md:mx-0 mt-8 sm:my-8 z-[900] w-[100%] lg:w-[540px] lg:mt-[40px]">
							{/*  */}
							<header
								onClick={props.togglePopUp}
								className="border cursor-pointer mx-auto lg:mx-0 h-9 sm:h-12 pl-[14px] pr-[6px] md:hover:bg-[#E3E3E3] border-[#333333] lg:px-[14px] justify-between rounded-md flex items-center ">
								<p className="lg:font-light font-[400] text-[14px] lg:text-[18px]">
									Select Design Type
								</p>

								{/* ===>===>====> CHEVRONDOWN ICON FOR MOBILE SCREEN  */}
								<button className="ml-auto mr-[7px] rotate-180 lg:hidden ">
									<ChevronDownIconMobile />
								</button>

								{/* ===>===>===> CHEVRONDOWN ICON FOR BIGGER SCREEN */}
								<button className="ml-auto rotate-180 hidden lg:block">
									<ChevronDown height={12} width={14} />
								</button>
							</header>
							<ul className="bg-[#F0F0F0] card pl-[14px] lg:pl-0">
								{designTypes.map((designType) => (
									<DesignTypeOption
										handleSelectDesignType={props.handleSelectDesignType}
										key={designType.id}
										designType={designType}
										togglePopUp={props.togglePopUp}
									/>
								))}
							</ul>
						</div>
					</div>
					{/* <div className="flex-[2]"></div> */}
				</div>
			</div>
		</div>
	);
}

interface Props {
	handleSelectDesignType: (type: string) => void;
	titleShown?: boolean;
	currentDesignType?: string;
}

export default function DesignTypeSelector(props: Props) {
	const { handleSelectDesignType, titleShown, currentDesignType } = props;
	const [shown, setShown] = useState(false);
	function togglePopUp() {
		setShown(!shown);
	}
	return (
		<div className="">
			{shown && (
				<DesignTypeModal
					handleSelectDesignType={handleSelectDesignType}
					togglePopUp={togglePopUp}
				/>
			)}
			<div
				onClick={togglePopUp}
				className="bg-[#E3E3E3] h-9 lg:h-[51px] lg:px-[14px] px-[14px] mb-[10px] justify-between cursor-pointer rounded-md flex items-center">
				<p className="lg:font-light font-[400] text-[14px] md:text-lg">
					{titleShown
						? currentDesignType || "Select Design Type"
						: "Select Design Type"}
				</p>

				{/* ===>===>====> CHEVRONDOWN ICON FOR MOBILE SCREEN  */}
				<button className="ml-auto  md:hidden ">
					<ChevronDownIconMobile />
				</button>
				{/* ===>===>===> CHEVRONDOWN ICON FOR BIGGER SCREEN */}
				<button className="ml-auto p-2 hidden md:block">
					<ChevronDown />
				</button>
			</div>
		</div>
	);
}
