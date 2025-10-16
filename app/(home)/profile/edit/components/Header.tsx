/** @format */

"use client";

import { useAlert } from "@/app/contexts/Alert";
import { AuthContext } from "@/app/contexts/AuthContext";
import AvatarIcon from "@/app/icons/avatar";
import UserService from "@/services/User";
import { Image } from "antd";
import { ChangeEventHandler, useContext, useEffect, useState } from "react";
import FirebaseService from "@/services/Firebase";
import Spinner from "@/app/(home)/components/Spinner";
import { Gender } from "@/services/User";


// Props for reusable gender button
interface GenderProps {
	genderType: Gender;
	setGender: (newGender: Gender) => void;
	isActive?: boolean;
}

// Form state shape
interface HeaderForm {
	gender: Gender;
	photoURL: string;
}

// Gender button component
function GenderButton({ genderType, setGender, isActive }: GenderProps) {
	const handleSelectGender = () => {
		setGender(genderType);
	};

	return (
		<div className="flex items-center">
			<p className="text-sm capitalize lg:text-base">{genderType.toLowerCase()}</p>
			<div className="flex items-center justify-center w-12 h-12">
				<button
					onClick={!isActive ? handleSelectGender : undefined}
					className={`w-7 h-7 rounded-full ${isActive ? "bg-setapat-black" : "border-8 border-setapat-black"
						}`}
				></button>
			</div>
		</div>
	);
}

// Main component
export default function EditProfileHeader() {
	const { openAlert } = useAlert();
	const { user, updateUser } = useContext(AuthContext);

	const [headerForm, setHeaderForm] = useState<HeaderForm>({
		gender: Gender.MALE,
		photoURL: "",
	});
	const [removingPhoto, setRemovingPhoto] = useState(false);
	const [loading, setLoading] = useState(false);

	// Sync with current user
	useEffect(() => {
		if (user) {
			setHeaderForm({
				gender: user.gender ?? Gender.MALE,
				photoURL: user.avatar ?? "",
			});
		}
	}, [user]);

	// Common update handler
	const handleUpdate = async (gender: Gender) => {
		if (!user) throw new Error("Sorry, you must be logged in to do this!");

		const res = await UserService.updateProfile({
			gender,
		});

		if (res.status !== "success") {
			throw new Error(res.message ?? "An error occurred. Please try again later.");
		}

		return res;
	};

	// Gender selection handler
	const setGender = async (gender: Gender) => {
		const prevGender = headerForm.gender;

		setHeaderForm((prev) => ({ ...prev, gender }));

		try {
			await handleUpdate(gender);
			updateUser({ gender })
		} catch (error) {
			// Roll back to previous state if update fails
			setHeaderForm((prev) => ({ ...prev, gender: prevGender }));

			const message = (error as Error).message ?? "An error occurred. Please try again later.";
			openAlert({ alertType: "error", message });
		}
	};

	// Remove profile photo
	const removePhoto = async () => {
		try {
			setRemovingPhoto(true);
			const res = await UserService.updateAvatar("")
			if (res.status !== "success") throw new Error(res.message ?? "An error occurred could not update profile profile")
			setHeaderForm((prev) => ({ ...prev, photoURL: "" }));
		} catch (error) {
			const message = (error as Error).message ?? "An error occurred. Please try again later.";
			openAlert({ alertType: "error", message });
		} finally {
			setRemovingPhoto(false);
		}
	};

	// Change/upload new profile photo
	const handleChangePhoto: ChangeEventHandler<HTMLInputElement> = async (e) => {
		const file = e.target.files?.item(0);

		e.target.value = ""; // allow re-selection of the same file

		if (!file) {
			openAlert({ alertType: "error", message: "No file selected" });
			return;
		}

		setLoading(true);

		try {
			const photoURL = await FirebaseService.uploadFiles(file);

			if (!photoURL) throw new Error("Could not update photo. Please try again later.");

			const res = await UserService.updateAvatar(photoURL)
			if (res.status !== "success") throw new Error(res.message ?? "An error occurred could not update profile profile");
			setHeaderForm((prev) => ({ ...prev, photoURL }));
			updateUser({ avatar: photoURL })
		} catch (error) {
			const message = (error as Error).message ?? "An error occurred. Please try again later.";
			openAlert({ alertType: "error", message });
		} finally {
			setLoading(false);
		}
	};

	return (
		<header className="flex items-center justify-between">
			{/* Profile photo section */}
			<div>
				{headerForm.photoURL ? (
					<div className="flex items-center bg-[#f0f0f0] justify-center rounded-full h-[96px] w-[96px]">
						<Image
							alt="Profile"
							height={"96px"}
							width={"96px"}
							preview={false}
							className="object-cover rounded-full"
							src={headerForm.photoURL}
						/>
					</div>
				) : (
					<div className="flex items-center justify-center rounded-full h-28 w-28 bg-grey-100">
						<AvatarIcon height={150} width={150} />
					</div>
				)}
			</div>

			{/* Controls section */}
			<div className="ml-auto">
				{/* Gender buttons */}
				<div className="flex flex-1 lg:gap-3 justify-end gap-[5px] items-center mb-2">
					<GenderButton
						isActive={headerForm.gender === Gender.MALE}
						genderType={Gender.MALE}
						setGender={setGender}
					/>
					<GenderButton
						isActive={headerForm.gender === Gender.FEMALE}
						genderType={Gender.FEMALE}
						setGender={setGender}
					/>
				</div>

				{/* Photo controls */}
				<div className="flex flex-row gap-4">
					<button
						disabled={loading || removingPhoto}
						onClick={removePhoto}
						className="text-sm disabled:cursor-not-allowed disabled:text-[#a8a8a8] font-medium text-right cursor-pointer"
					>
						{
							removingPhoto
								? (
									<>
										<Spinner height={16} width={16} clasName="lg:hidden" />
										<Spinner clasName="hidden lg:inline-block" />
									</>
								)
								: <span>Remove Photo</span>
						}
					</button>

					<div>
						<label
							htmlFor="profile-photo-picker"
							className={`lg:w-[169px] w-[115px] cursor-pointer h-[25px] lg:h-[32px] bg-black my-2 text-[14px] lg:text-[18px] rounded-[7px] text-white flex items-center justify-center ${loading ? "cursor-not-allowed opacity-60" : ""
								}`}
						>
							{loading
								? <>
									<Spinner height={16} width={16} clasName="lg:hidden" />
									<Spinner clasName="hidden lg:inline-block" />
								</>
								: <span>Change Photo</span>}
						</label>
						<input
							type="file"
							id="profile-photo-picker"
							className="hidden"
							onChange={handleChangePhoto}
							disabled={loading}
						/>
					</div>
				</div>
			</div>
		</header>
	);
}
