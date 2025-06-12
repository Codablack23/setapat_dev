/** @format */

"use client";
import SearchIcon from "@/app/icons/search";
import ChevronDown from "@/app/icons/chevron-down";
import { DesignType, designTypes } from "../../constants";
import { MouseEventHandler, useState } from "react";
import { useRouter } from "next/navigation";

interface DesignTypeProps {
	designType: DesignType;
	origin?:"dropdown" | "page"
	togglePopUp: () => void;
}
interface DesignTypeModalProps {
	togglePopUp: () => void;
	
}
function DesignTypeOption(props: DesignTypeProps) {
	const router = useRouter();

	const [shown, setShown] = useState(false);
	const { designType } = props;

	const goToDesignType: MouseEventHandler<HTMLElement> = (e) => {
		if(props.origin == "page") return;
		e.stopPropagation();
		router.push(
			`/design-plan/one-off/?design_type=${designType.name.toLowerCase()}`,
		);
		props.togglePopUp();
	};

	return (
		<li>
			<div
				onClick={goToDesignType}
				className={`px-[14px] h-9 lg:h-[51px] cursor-pointer border-b flex ${
					designType.subtypes.length > 0
						? shown
							? "bg-white border-b rounded-md border-[#333333]"
							: "border-[#E3E3E3]"
						: "border-[#E3E3E3] hover:bg-[#A8A8A8] hover:text-white"
				} items-center justify-between  text-sm font-bold`}>
				<p className="text-sm font-normal lg:text-base lg:font-bold">
					{designType.name}
				</p>

				{designType.subtypes.length > 0 ? (
					<button
						onClick={() => setShown(!shown)}
						className={`${
							shown ? "rotate-180" : "rotate-0"
						} h-6 w-6 sm:h-9 sm:w-9 flex items-center justify-center`}>
						<ChevronDown height={10} width={12} />
					</button>
				) : null}
			</div>

			<div
				className={`card ${
					shown ? "max-h-screen overflow-auto" : "max-h-[0] overflow-hidden"
				}`}>
				{designType.subtypes.length > 0
					? designType.subtypes.map((subType) => {
							const { sizes } = subType;
							const subTypeSize = sizes[0];
							const px = subTypeSize.dimensions.px
								? subTypeSize.dimensions.px
								: [0, 0];
							const [width, height] = px;
							return (
								<div
									key={`${designType.name}-${subType.id}`}
									className="p-2 border-y py-3 flex items-center justify-between border-[#E3E3E3] text-sm">
									<p className="">
										<b>{subType.name}</b>{" "}
										<span className="inline-block ml-2">
											{width} x {height}
										</span>
									</p>
								</div>
							);
					  })
					: null}
			</div>
		</li>
	);
}

export function SearchDesignTypeModal(props: DesignTypeModalProps) {
	return (
		<div className="fixed top-0 z-[900] pl-[16px] lg:pl-0 pt-[28px] lg:pt-32 left-0 w-full overflow-auto h-full">
			<div className="bg-white fixed z-[899] top-0 left-0 w-full h-full"></div>
			<div className="lg:max-w-[615px] w-full lg:pl-[16px] flex flex-col justify-center items-center mx-auto pr-[14px] lg:pr-0">
				<div className="relative mt-16 z-[900] w-full 2xl:max-w-xl mx-auto ">
					<header
						onClick={props.togglePopUp}
						className="border cursor-pointer h-[36px] lg:h-[51px] hover:bg-[#E3E3E3] border-[#333333] pl-3 pr-[14px] lg:pr-[20px] justify-between rounded-md flex items-center">
						<p className="text-sm font-normal lg:font-light lg:text-base">
							Select Design Type
						</p>
						<button className="ml-auto rotate-180">
							<ChevronDown
								height={11}
								width={18}
								className="hidden lg:block"
							/>
							<ChevronDown height={12} width={13} className=" lg:hidden" />
						</button>
					</header>
					<ul className="mt-1 bg-[#F0F0F0] card">
						{designTypes.map((designType) => (
							<DesignTypeOption
								togglePopUp={props.togglePopUp}
								key={designType.id}
								designType={designType}
							/>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}
export function DesignTypeList() {
	return (
		<div className="h-full">
			<div className="main-container">
				<div className="relative mt-9 sm:mt-[112px] z-[900] max-w-xl mx-auto">
					<ul className="mt-1 bg-[#F0F0F0] card">
						{designTypes.map((designType) => (
							<DesignTypeOption
								togglePopUp={() => {}}
								key={designType.id}
								origin="page"
								designType={designType}
							/>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
}

export default function SearchByDesignType(props: DesignTypeModalProps) {
	return (
		<>
			<div
				onClick={props.togglePopUp}
				className="hidden cursor-pointer flex-[2] md:flex items-center navbar-search">
				<div className="flex bg-[#f0f0f0] px-[14px] w-full rounded-md items-center justify-between h-[59px]">
					<input
						type="text"
						placeholder="Search for design types"
						className="placeholder:text-[#737171] border-none focus:border-none focus:outline-none bg-[#f0f0f0]"
					/>
					<button className="">
						<SearchIcon
							width={37}
							height={38}
							className="hidden md:inline-block"
						/>
						<SearchIcon width={24} height={24} className="md:hidden" />
					</button>
				</div>
			</div>
		</>
	);
}
