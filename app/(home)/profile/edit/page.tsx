/** @format */

"use client";
import Header from "../components/header";
import { useEffect, useContext, useState, ReactNode } from "react";
import Loader from "../components/Loader";
import { AuthContext } from "@/app/contexts/AuthContext";
import EditProfileHeader from "./components/Header";
import EditProfileForm from "./components/Form";
import Reason from "./components/Reason";
import UserService from "@/services/User";
import { message, notification } from "antd";
import Spinner from "../../components/Spinner";
import { BackHeader2 } from "../../components/shared/BackHeader";

export default function Page() {
	const [isLoading, setIsLoading] = useState(false);
	const { loading, user: userDetail, updateUser } = useContext(AuthContext);
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [reason, setReason] = useState("");
	const [email, setEmail] = useState("");
	const [phoneNumber, setPhoneNumber] = useState("");
	const [telegramHandle, setTelegramHandle] = useState("");
	const [isEditing, setIsEditing] = useState(false);

	useEffect(() => {
		if (!loading && !userDetail) {
			window.location.assign(`/accounts/login?next=/profile/edit`);
		} else {
			if (userDetail) {
				setEmail(userDetail!.email);
				setPhoneNumber(userDetail!.phone_number);
				setLastName(userDetail!.lastname);
				setFirstName(userDetail!.firstname);
				setReason(userDetail!.reason ?? "");
				if (userDetail?.telegram_handle) {
					setTelegramHandle(userDetail?.telegram_handle);
				}
			}
		}
	}, [loading, userDetail]);
	const [api, contextHolder] = notification.useNotification();

	const openNotification = (message: ReactNode, description: ReactNode) => {
		api.error({
			message,
			description,
			duration: 10,
		});
	};

	const handleSave = async () => {
		setIsLoading(true);
		const res = await UserService.updateProfile({
			email,
			lastname: lastName,
			phone_number: phoneNumber,
			firstname: firstName,
			telegram_handle: telegramHandle,
			reason,
		});
		setIsLoading(false);
		if (res.status === "success") {
			message.success("Profile updated Successfully");
			updateUser({
				email,
				lastname: lastName,
				phone_number: phoneNumber,
				firstname: firstName,
				telegram_handle: telegramHandle,
				reason,
			});
			setIsEditing(false);
		} else {
			openNotification("Error", res.message);
		}
	};

	return (
		<section className="max-w-[1126px] mx-auto px-4">
			{contextHolder}
			<BackHeader2 title="Profile" />
			<section className="mt-4 mb-8 md:mx-auto">
				{loading ? (
					<Loader />
				) : userDetail ? (
					<div className="max-w-xl lg:max-w-[615px] mx-auto my-10 text-left">
						<EditProfileHeader />
						<EditProfileForm
							isEditing={isEditing}
							firstName={firstName}
							lastName={lastName}
							email={email}
							phoneNumber={phoneNumber}
							telegramHandle={telegramHandle}
							setFirstName={setFirstName}
							setLastName={setLastName}
							setPhoneNumber={setPhoneNumber}
							setEmail={setEmail}
							setTelegramHandle={setTelegramHandle}
						/>
						<Reason
							value={!reason ? "Select Options" : reason}
							setValue={setReason}
							isEditing={isEditing}
						/>
						<div className="mt-3 lg:mt-0">
						{isEditing ? (
							<button
								onClick={handleSave}
								disabled={isLoading}
								className="flex items-center justify-center w-full py-2 my-5 text-base text-center text-white rounded-md disabled:cursor-not-allowed disabled:bg-[#a8a8a8] bg-setapat-black lg:text-lg">
								{isLoading ? <Spinner /> : <span>Save</span>}
							</button>
						) : (
							<button
								onClick={() => setIsEditing((prev) => !prev)}
								className="w-full py-2 text-base font-normal text-black border border-gray-600 rounded-md lg:font-semibold lg:text-lg">
								Edit Profile
							</button>
						)}

						</div>
					</div>
				) : null}
			</section>
		</section>
	);
}
