/** @format */

"use client";
import Spinner from "@/app/(home)/components/Spinner";
import { Select } from "antd";
import { ErrorMessage, Field, Formik, FormikHelpers } from "formik";
import Link from "next/link";
import { useState } from "react";

interface FormValues {
	firstName: string;
	lastName: string;
	email: string;
	password: string;
	confirmPassword: string;
	phone: string;
}
interface CountryCode {
	value: string;
	label: string;
	cc: string;
	call_code: string;
}
interface FormProps {
	initialValues: FormValues;
	validationSchema: any;
	loadingCountryCode: boolean;
	callCode: string;
	loading: boolean;
	options: CountryCode[];
	handleSelectCode: (value: string) => void;
	handleSubmit: (values: FormValues) => Promise<void>;
}

export default function CreateForm(props: FormProps) {
	const [passwordShown, setPasswordShown] = useState(false);
	const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);
	const onSubmit = (values: FormValues, {}: FormikHelpers<FormValues>) => {
		props.handleSubmit(values);
	};
	return (
		<Formik
			initialValues={props.initialValues}
			validationSchema={props.validationSchema}
			onSubmit={onSubmit}>
			{({ handleSubmit }) => (
				<form
					onSubmit={(e) => {
						e.preventDefault();
						handleSubmit(e);
					}}>
					<section className="mt-5 sm:mt-14 border border-black rounded-md p-6  text-[#707070]">
						<h3 className="font-bold text-4xl text-center text-black">
							Register
						</h3>
						<div className="mt-14">
							<label
								htmlFor=""
								className="text-[#707070] px-4 text-sm sm:text-base">
								First Name <span>*</span>
							</label>
							<Field
								type="text"
								name="firstName"
								className="w-full px-4 h-12 text-base lg:text-xl rounded-md border border-gray-200 font-light"
								placeholder="First Name"
							/>
							<ErrorMessage
								className="font-medium text-red-600 text-sm"
								name="firstName"
								component="div"
							/>
						</div>
						<div className="my-4">
							<label htmlFor="" className="px-4 text-sm sm:text-base">
								Last Name <span>*</span>
							</label>
							<Field
								type="text"
								name="lastName"
								className="w-full p-1 px-4 h-12 font-light text-[#707070] text-base lg:text-xl  rounded-md border border-gray-200"
								placeholder="Last Name"
							/>
							<ErrorMessage
								className="font-medium text-red-600 text-sm"
								name="lastName"
								component="div"
							/>
						</div>
						<div className="my-4">
							<label
								htmlFor=""
								className="text-[#707070] px-4 text-sm sm:text-base">
								Email <span>*</span>
							</label>
							<Field
								type="email"
								name="email"
								className="w-full px-4 h-12 text-base lg:text-xl text-[#707070] font-light rounded-md border border-gray-200"
								placeholder="Enter Email"
							/>
							<ErrorMessage
								className="font-medium text-red-600 text-sm"
								name="email"
								component="div"
							/>
						</div>
						<div className="my-4">
							<label htmlFor="" className="px-4 block text-sm sm:text-base">
								Phone Number <span>*</span>
							</label>
							<div className="border px-4 h-12 flex items-center gap-3 border-gray-200 rounded-md">
								<Select
									loading={props.loadingCountryCode}
									bordered={false}
									options={props.options}
									value={props.callCode}
									onSelect={props.handleSelectCode}
								/>
								<Field
									type="number"
									name="phone"
									minLength={9}
									placeholder="123 456 7890"
									maxLength={20}
									style={{ outline: "none" }}
									className="flex-1 text-base sm:text-xl"
								/>
							</div>
							<ErrorMessage
								className="font-medium text-red-600 text-sm"
								name="phone"
								component="div"
							/>
						</div>
						<div className="my-4">
							<label
								htmlFor=""
								className="text-sm sm:text-base px-4 text-[#707070]">
								Password <span>*</span>
							</label>
							<div className="border border-gray-200 px-4 flex rounded-md w-full">
								<Field
									type={passwordShown ? "text" : "password"}
									name="password"
									className="outline-none text-[#707070] h-12  w-10/12 text-base sm:text-xl font-light"
									placeholder="Password"
								/>
								<button
									type="button"
									onClick={() => setPasswordShown((prev) => !prev)}
									className="ml-auto text-[#333333] text-lg">
									{passwordShown ? (
										<i className="bi bi-eye-slash-fill text-2xl"></i>
									) : (
										<i className="bi bi-eye-fill text-2xl"></i>
									)}
								</button>
							</div>
							<ErrorMessage
								className="font-medium text-red-600 text-sm"
								name="password"
								component="div"
							/>
						</div>
						<div className="my-4">
							<label htmlFor="" className="px-4 text-sm sm:text-base">
								Confirm password <span>*</span>
							</label>
							<div className="border border-gray-200 px-4 flex rounded-md w-full">
								<Field
									type={confirmPasswordShown ? "text" : "password"}
									name="confirmPassword"
									className="outline-none h-12 w-10/12 text-base sm:text-xl font-light"
									placeholder="Password"
								/>
								<button
									onClick={() => setConfirmPasswordShown((prev) => !prev)}
									type="button"
									className="ml-auto text-[#333333] text-lg">
									{confirmPasswordShown ? (
										<i className="bi bi-eye-slash-fill text-2xl"></i>
									) : (
										<i className="bi bi-eye-fill text-2xl"></i>
									)}
								</button>
							</div>
							<ErrorMessage
								className="font-medium text-red-600 text-sm"
								name="confirmPassword"
								component="div"
							/>
						</div>
					</section>
					<div className="max-w-[400px] mx-auto">
						<p className="text-[#737171] text-sm sm:text-base text-center mt-4 mb-3">
							By registering you agree to our <br />{" "}
							<Link href={"/accounts/privacy-policy"}>
								<span className="font-bold text-setapat-black">
									Privacy Policy
								</span>
							</Link>{" "}
							and{" "}
							<Link href={"/accounts/terms-of-service"}>
								<span className="font-bold text-gray-700">
									Terms Of Service
								</span>
							</Link>{" "}
						</p>

						<button
							type="submit"
							disabled={props.loading}
							className="w-full flex items-center justify-center text-center disabled:cursor-not-allowed text-base md:text-lg rounded-md h-[51px] bg-[#333333] text-white">
							{props.loading ? <Spinner /> : <span>Register</span>}
						</button>
						<p className="text-[#737171] text-sm mt-5 sm:text-base text-center">
							Already registered with us?{" "}
						</p>
						<div className="flex items-center -mt-6 justify-center gap-[6px] text-sm sm:text-base">
							<Link href={"/accounts/login"}>
								<button className="font-bold text-setapat-black">
									Sign in{" "}
								</button>
							</Link>
							<p className="text-[#737171] text-sm sm:text-base text-center my-5">
								or
							</p>
							<Link href={"/accounts/login"}>
								<button className="font-bold text-setapat-black">
									Reset Password{" "}
								</button>
							</Link>
						</div>
					</div>
				</form>
			)}
		</Formik>
	);
}
