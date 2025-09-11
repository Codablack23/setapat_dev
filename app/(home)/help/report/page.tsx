/** @format */

"use client";

import { DropDown2 } from "@/app/(home)/design-plan/one-off/components/DropDown";
import Header from "../components/header";
import { useState } from "react";
import ComplaintReason from "../components/ComplaintReasons";
import { BackHeader2 } from "../../components/shared/BackHeader";
import Image from "next/image";

export default function Page() {
	const [current, setCurrent] = useState({
		value: "A5",
		id: 1,
	});
	interface Option {
		value: string;
		label: string;
	}

	const [reason, setReason] = useState("");
	const [isEditing, setIsEditing] = useState(false);
	const handleSelect = (value: string) => {
		setReason(value);
	};

	return (
		<section className="text-xs px-4 lg:px-0  sm:text-base max-w-[1126px] mx-auto">
			<div className="lg:px-1">
				<BackHeader2 title="Report an Issue" />
			</div>
			<div className="">
				<div className="lg:my-8  max-w-[615px] mx-auto">
					<div>
						<header className="h-14 px-[14px] sm:h-[79px] lg:my-2 flex items-center gap-2 lg:gap-4 bg-[#E3E3E3]">
							<div className="lg:w-[36px] lg:h-[36px] hidden lg:flex items-center justify-center">
								<Image
									src={"/icons/report.svg"}
									alt="report icon"
									height={36}
									width={36}
								/>
							</div>

							<div className="lg:w-[36px] lg:h-[36px] flex lg:hidden items-center justify-center">
								<Image
									src={"/icons/report.svg"}
									alt="report icon"
									height={24}
									width={24}
								/>
							</div>
							<p className="font-semibold text-sm md:text-lg">
								Report An Issue
							</p>
						</header>

						<div className="lg:my-3">
							<ComplaintReason
								value={reason}
								onSelect={handleSelect}
								// isEditing={isEditing}
							/>

							<p className="my-4 text-xs font-light sm:text-lg">
								Please be as detailed as possible and let us know if you expect
								or require any specific benefits. Response will be forwarded to
								your email address used in your account registration
							</p>
							<textarea
								style={{ outline: "none" }}
								placeholder="Write us a message"
								className="p-3 text-setapat-black border rounded-md my-3 border-[#A8A8A8] bg-[#F0F0F0] w-full resize-none"
								id=""
								rows={7}></textarea>
							<button className="bg-setapat-black h-12 flex items-center justify-center text-base sm:text-lg text-center rounded-md text-white w-full">
								Submit
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
