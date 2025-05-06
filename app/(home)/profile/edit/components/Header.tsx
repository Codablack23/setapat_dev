/** @format */

"use client";

import { Image } from "antd";
type Gender = "male" | "female";
interface ProfileHeader {
	photoURL: null | string;
	gender: string;
	setPhotoURL: (newURL: string) => void;
	setGender: (newGender: Gender) => void;
}

export default function EditProfileHeader(props: ProfileHeader) {
	return (
		<header className="flex items-center justify-between">
			<div>
				{props.photoURL ? (
					<div className="h-28 flex items-center justify-center w-28 bg-grey-100 rounded-full">
						<Image
							alt="some image"
							height={"96px"}
							width={"96px"}
							className="rounded-full"
							src="/icons/profile-icon.svg"
						/>
					</div>
				) : (
					<div className="h-28 flex items-center justify-center w-28 bg-grey-100 rounded-full">
						<Image
							alt="some image"
							height={"150px"}
							width={"150px"}
							className="rounded-full"
							src="/icons/profile-icon.svg"
						/>
					</div>
				)}
			</div>

			{/* ===>>===>>=== */}
			<div>
				<div className="flex items-center gap-[24px] lg:gap-0 justify-between">
					<div className="flex lg:gap-3 gap-[5px] items-center">
						<p className="text-xs lg:text-lg">Male</p>
						<button
							onClick={() => props.setGender("male")}
							className="lg:h-[36px] lg:w-[36px] w-[20px] h-[20px] flex items-center justify-center rounded-full bg-black">
							{props.gender.toLowerCase() === "male" ? (
								<span className="h-3 w-3 lg:w-5 lg:h-5 bg-[#ffff] rounded-full"></span>
							) : null}
						</button>
					</div>
					<div className="flex gap-[5px] lg:gap-3 lg:mr-6 items-center">
						<p className="text-xs lg:text-lg">Female</p>
						<button
							onClick={() => props.setGender("female")}
							className="lg:h-[36px] lg:w-[36px] w-[20px] h-[20px] flex items-center justify-center rounded-full bg-black">
							{props.gender.toLowerCase() === "female" ? (
								<span className="h-3 w-3 lg:w-5 lg:h-5 bg-[#ffff] rounded-full"></span>
							) : null}
						</button>
					</div>
				</div>

				<div className="flex flex-col items-end lg:flex-row lg:items-center lg:gap-4 pt-[14px] lg:pt-0">
					<span className="text-xs text-right cursor-pointer ">
						Remove Photo
					</span>
					<button className="lg:w-[169px] w-[115px] h-[25px] lg:h-[32px] bg-black my-2 text-[14px] lg:text-[18px] rounded-[7px]  text-white flex items-center justify-center">
						Change Photo
					</button>
				</div>
			</div>
		</header>
	);
}
