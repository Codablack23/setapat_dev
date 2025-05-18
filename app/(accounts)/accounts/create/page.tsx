"use client";
import GoogleLoginButton from "../components/GoogleLoginButton";
import useSignUpForm from "../hooks/useSignUpForm";
import CreateForm from "./components/CreateForm";

export default function RegisterPage() {
  const {
    handleGoogleSignup,
    contextHolder,
    ...hookData
  } = useSignUpForm()
  
  return (
    <section className="my-4 mx-4 max-w-[550px] sm:mx-auto gap-3">
      {contextHolder}
      <section className="max-w-[400px] mx-auto px-6">
        <GoogleLoginButton title="signup_with" onSuccess={handleGoogleSignup}/>
      </section>
      <div className="flex h-[16px] mt-3 py-2 items-center max-w-[400px] mx-auto gap-2 md:hidden">
        <div className="h-[1px] border-b border-[rgba(0,0,0,.2)] flex-1"></div>
        <p className="font-medium text-sm text-[rgba(0,0,0,0.2)]">OR</p>
        <div className="h-[1px] border-b border-[rgba(0,0,0,.2)] flex-1"></div>
      </div>
      <div>
        <CreateForm
          {...hookData}
        />
      </div>
    </section>
  )
}