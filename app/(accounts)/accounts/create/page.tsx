"use client";
import useSignUpForm from "../hooks/useSignUpForm";
import CreateForm from "./components/CreateForm";


export default function RegisterPage(){

  const formData = useSignUpForm()

  const {contextHolder} = formData
  
    return(
      <section className="my-4 mx-4 max-w-md sm:mx-auto gap-3">
        {contextHolder}
        <div>
          <CreateForm
            	{...formData}
          />
        </div>
      </section>
    )
 }