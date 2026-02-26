/** @format */

"use client";
import Link from "next/link";
import useLoginForm from "../hooks/useLoginForm";
import Spinner from "@/app/(home)/components/Spinner";
import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox";
import { useState } from "react";
import GoogleLoginButton from "../components/GoogleLoginButton";

export default function LoginPage() {
  const [checked, setChecked] = useState(false);
  const {
    email,
    password,
    loading,
    passwordShown,
    contextHolder,
    handleEmailInput,
    handlePasswordInput,
    togglePasswordVisibility,
    handleSubmit,
	handleGoogleLogin,
  } = useLoginForm();

  return (
    <>
      {contextHolder}
      <section className="max-w-[524px] mx-auto px-4 gap-3">
        <section className="max-w-[400px] mx-auto px-6">
          <GoogleLoginButton 
		    title={"signin"}
			onSuccess={handleGoogleLogin}
		  />
        </section>
        <div className="flex h-[16px] my-3 py-2 items-center max-w-[400px] mx-auto gap-2 md:hidden">
          <div className="h-[1px] border-b border-[rgba(0,0,0,.2)] flex-1"></div>
          <p className="font-medium text-sm text-[rgba(0,0,0,0.2)]">OR</p>
          <div className="h-[1px] border-b border-[rgba(0,0,0,.2)] flex-1"></div>
        </div>
        <div className="mt-5 sm:mt-14">
          <form
            onSubmit={handleSubmit}
            className="border border-black rounded-[7px] lg:py-2 pt-[32px] pb-20 sm:pt-6 px-6 h-[584px]"
          >
            <h3 className="font-black sm:font-[900] pr-[27px] lg:pr-0 mx-auto leading-[35px] w-[300px] lg:w-full text-[32px] lg:text-4xl sm:px-0 text-center mb-12 text-black">
              Secure Client Login
            </h3>
            <div className="my-3 mt-[74px] sm:mt-7">
              <label
                htmlFor=""
                className="px-4 text-base sm:text-lg text-[#707070]"
              >
                Email Address
              </label>
              <input
                value={email}
                required
                onChange={handleEmailInput}
                type="email"
                className="w-full focus:bg-transparent px-4 h-12 rounded-md focus:outline-none text-[#707070] border text-base lg:text-xl font-light border-gray-200"
                placeholder="Enter email"
              />
            </div>
            <div className="my-3">
              <div className="flex items-center justify-between px-4">
                <label htmlFor="" className="text-base sm:text-lg text-[#707070]">
                  Password <span>*</span>
                </label>
                <Link href={"/accounts/forgot-password"}>
                  <p className="text-sm sm:text-lg">Forgot?</p>
                </Link>
              </div>
              <div className="flex w-full h-12 px-4 border border-gray-200 rounded-md">
                <input
                  minLength={8}
                  required
                  value={password}
                  onChange={handlePasswordInput}
                  type={!passwordShown ? "password" : "text"}
                  className="outline-none text-[#707070] focus:bg-transparent w-10/12 text-base lg:text-xl font-light"
                  placeholder="Password"
                />
                <button
                  type="button"
                  className="ml-auto"
                  onClick={togglePasswordVisibility}
                >
                  <i
                    className={
                      passwordShown ? "bi bi-eye-slash-fill" : "bi bi-eye-fill"
                    }
                  ></i>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between px-3 my-3 text-sm mb-9">
              <div className="flex items-center gap-x-[7px] sm:gap-[18px]">
                <SetapatCheckBox
                  checked={checked}
                  onClick={() => setChecked((prev) => !prev)}
                />
                <p className="text-[#737171] sm:text-[#333333] font-normal lg:font-medium">
                  Remember Me
                </p>
              </div>
            </div>
            {loading ? (
              <button
                className="w-full rounded-md flex items-center justify-center p-2 bg-[#333333] text-white"
                type="button"
              >
                <Spinner />
              </button>
            ) : (
              <button className="w-full rounded-md lg:text-[18px] text-[16px] lg:h-[51px] h-[44px] bg-[#333333] text-white">
                Login
              </button>
            )}
            <p className="text-[#A8A8A8] text-base text-center mt-3 sm:mt-10">
              Not a member yet?{" "}
            </p>
            <p className="text-sm text-center sm:text-lg">
              <Link href={"/accounts/create"}>
                <span className="font-bold text-sm text-center text-[#333333]">
                  Create an Account
                </span>
              </Link>{" "}
              or{" "}
              <Link href={"/accounts/forgot-password"}>
                <span className="font-bold text-sm text-center text-[#333333]">
                  Reset Password
                </span>
              </Link>{" "}
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
