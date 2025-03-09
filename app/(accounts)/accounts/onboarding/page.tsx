"use client";
import {useEffect, useContext,useState, ReactNode} from 'react'
import { AuthContext } from "@/app/contexts/AuthContext";
import EditAccountHeader from "./components/Header";
import Accounts from "@/services/Accounts";
import { message, notification } from "antd";
import EditAccountForm from './components/FoamOnboard';
import Reason from './components/onBoardReason';
import Spinner from '@/app/(home)/components/Spinner';
import Header from '@/app/(home)/profile/components/header';
import Loader from '@/app/(home)/profile/components/Loader';
import { useRouter } from 'next/navigation';
import { SetapatDropDown } from '@/app/(home)/components/shared/SetapatDropDown';

export default function Page(){
  const router = useRouter()
  const [isLoading,setIsLoading] = useState(false)
  const [gender,setGender] = useState("male")
  const [photoURL,setPhotoURL] = useState("")
  const {loading,user:userDetail} = useContext(AuthContext)
  const [firstName,setFirstName] = useState("")
  const [lastName,setLastName] = useState("")
  const [reason,setReason] = useState("")
  const [email,setEmail] = useState("")
  const [phoneNumber,setPhoneNumber] = useState("")
  const [telegramHandle,setTelegramHandle] = useState("")
  const [isEditing,setIsEditing] = useState(false)

  useEffect(()=>{
    if(!loading && !userDetail){
     window.location.assign(`/accounts/login`)
    }else{
        if(userDetail?.gender){
            setGender(userDetail?.gender)
        } 
        if(userDetail?.photoURL){
            setGender(userDetail?.photoURL)
        }
        setEmail(userDetail?.email)
        setPhoneNumber(userDetail?.phoneNumber)
        setLastName(userDetail?.lastName)
        setFirstName(userDetail?.firstName)
        setReason(userDetail?.reason)
        if(userDetail?.telegramHandle){
            setTelegramHandle(userDetail?.telegramHandle)
        }
        
    }
},[loading,userDetail])

const [api, contextHolder] = notification.useNotification();

const openNotification = (message:ReactNode,description:ReactNode) => {
  api.error({
    message,
    description,
    duration: 10,
  });
};

const handleSave = async ()=>{
   setIsLoading(true)
   const res = await Accounts.updateProfile({
      email,
      lastName,
      phoneNumber,
      firstName,
      telegramHandle,
   })
   setIsLoading(false)
   if(res.status === "success"){
    message.success("Profile updated Successfully")
    setIsEditing(false)
    router.push("/")


   }else{
    openNotification("Updating Profile Failed",res.message)
   }

}
  return(
    <section>
        {contextHolder}
      {/* <Header
       title="Back"
      /> */}
      <section className="mt-16 mb-8 mx-3 md:mx-auto">
        {loading?
        <Loader/>:
         userDetail?
        <div className="max-w-xl mx-auto text-left my-10">
          <EditAccountHeader
           gender={gender}
           setGender={setGender}
           setPhotoURL={setPhotoURL}
           photoURL={photoURL}
          />
          <EditAccountForm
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
           <p className="text-lg font-semibold my-3 px-4">What are you using Setapat for? </p>
         <SetapatDropDown
          value={''}
          onSelect={function (value, option) {} }
          options={[]}
          />
         {isEditing
         ?<button onClick={handleSave} disabled={isLoading} className="my-5 disabled:cursor-not-allowed flex items-center justify-center text-center  w-full bg-dark text-white text-lg rounded-md py-2">
            {isLoading
            ?<Spinner/>
            :<span>Save</span>
            }
         </button>
         :<button onClick={()=>setIsEditing(prev=>!prev)} className="my-5 w-full text-black border font-semibold border-gray-600 text-lg rounded-md py-2">Edit profile info</button>}
        </div>
         :null
        }
      </section>
    </section>
  )
}