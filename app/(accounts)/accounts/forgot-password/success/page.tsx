"use client"
import { Image } from "antd";
import Link from "next/link";

export default function ForgotPassword(){
    return(
    <section className="my-8 max-w-lg mx-auto">
        <div className="border text-center border-[#333333] rounded-md p-6">
            <h3 className="font-bold text-4xl text-center mb-4">Lost Password Reset</h3>
            <Image
            src="/icons/reset-password.png"
            alt="reset-password-icon"
            className=""
            />
            <h3 className="font-bold text-2xl text-center mb-4">Password Reset <br />Requested</h3>
            <div className="max-w-[300px] mx-auto my-6 text-center">
                <p >If the email address you entered <br />matched an existing account,<br />please check your email for <br />instructions on what to do next.</p>
            </div>
            <p className="text-[#737171] text-center my-5">Not a member yet?<br /> <Link href={"/accounts/create"}><span className="font-semibold">Create an Account</span></Link></p>
        </div>
    </section>
    )
}