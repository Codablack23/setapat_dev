"use client";
import { useEffect, useContext, useState, ReactNode } from "react";
import { AuthContext } from "@/app/contexts/AuthContext";
import UserService from "@/services/User";
import { message, notification } from "antd";
import Spinner from "@/app/(home)/components/Spinner";
import Loader from "@/app/(home)/profile/components/Loader";
import { useRouter } from "next/navigation";
import EditProfileHeader from "@/app/(home)/profile/edit/components/Header";
import EditProfileForm from "@/app/(home)/profile/edit/components/Form";
import Reason from "@/app/(home)/profile/edit/components/Reason";

export default function Page() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { loading, user: userDetail, updateUser } = useContext(AuthContext);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [reason, setReason] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [telegramHandle, setTelegramHandle] = useState("");

  useEffect(() => {
    if (!loading) {
      if (userDetail) {
        setEmail(userDetail!.email);
        setPhoneNumber(userDetail!.phone_number);
        setLastName(userDetail!.lastname);
        setFirstName(userDetail!.firstname);
        if (userDetail?.telegram_handle) {
          setTelegramHandle(userDetail?.telegram_handle);
        }
      }else{
          window.location.assign(`/accounts/login`);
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
      reason,
      telegram_handle: telegramHandle,
    });
    if (res.status === "success") {
      message.success("Profile updated Successfully");
      updateUser({
        email,
        lastname: lastName,
        phone_number: phoneNumber,
        firstname: firstName,
        telegram_handle: telegramHandle,
      });
      router.push("/");
    } else {
      setIsLoading(false);
      openNotification("Updating Profile Failed", res.message);
    }
  };
  return (
    <section className="max-w-[1126px] mx-auto px-4">
      {contextHolder}
      <section className="mt-4 mb-8 md:mx-auto">
        {loading ? (
          <Loader />
        ) : userDetail ? (
          <div className="max-w-xl mx-auto my-10 text-left">
            <EditProfileHeader />
            <EditProfileForm
              isEditing={true}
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
            <Reason value={reason} setValue={setReason} isEditing={true} />
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="flex items-center justify-center w-full py-2 my-5 text-base text-center text-white rounded-md disabled:cursor-not-allowed disabled:bg-[#a8a8a8] bg-setapat-black lg:text-lg"
            >
              {isLoading ? <Spinner /> : <span>Save</span>}
            </button>
          </div>
        ) : null}
      </section>
    </section>
  );
}
