/** @format */

"use client";

import Link from "next/link";
import { useContext, useState } from "react";
import { AuthContext } from "@/app/contexts/AuthContext";
import Accounts from "@/services/Auth";
import { useRouter } from "next/navigation";
import { Image, message } from "antd";
import CartIcon from "@/app/icons/cart";
import LockIcon from "@/app/icons/lock";
import BellIcon from "@/app/icons/bell";
import FavIcon from "@/app/icons/fav";
import CardIcon from "@/app/icons/card";
import RightIcon from "@/app/icons/right-icon";
import LinedTitle from "./LinedTitle";
import Header from "../../help/components/header";
import EditIcon from "@/app/icons/edit";
import ItemLink from "../../components/shared/ItemLink";
import AvatarIcon from "@/app/icons/avatar";
import useModal from "@/hooks/useModal";
import SetapatConfirmationModal from "@/app/setapat-components/SetapatConfirmation";
import { BackHeaderWithoutArrow } from "../../components/shared/BackHeader";
import { IconProps } from "@/lib/interfaces";
import { SwitchAccountIcon } from "@/app/icons/switch";
import { MoreModal } from "@/app/setapat-components/MoreModal";
import { SwitchAccountModal } from "@/app/setapat-components/SwitchAccountModal";

const AccountLinks = [
  {
    id: 1,
    href: "/orders",
    title: "Order Summary",
    Icon: CartIcon,
    badge: false,
  },
  {
    id: 2,
    href: "/profile/favorite",
    title: "Favourite",
    Icon: FavIcon,
    badge: false,
  },
  {
    id: 3,
    href: "/profile/notifications",
    title: "Notifications",
    Icon: BellIcon,
    badge: true,
  },
];

const SettingsLinks = [
  {
    id: 1,
    href: "/profile/edit",
    title: "Change Password",
    Icon: LockIcon,
    badge: false,
  },
  {
    id: 2,
    href: "/profile/payment-method",
    title: "Payment",
    Icon: CardIcon,
    badge: false,
  },
];

function ProfilePicture() {
  const { user } = useContext(AuthContext);

  if (!user?.avatar) {
    return (
      <>
        <div className="w-[60px] h-[60px] rounded-full hidden lg:block">
          <AvatarIcon width={60} height={60} />
        </div>
        <div className="w-[30px] h-[30px] rounded-full lg:hidden">
          <AvatarIcon width={30} height={30} />
        </div>
      </>
    );
  }
  return (
    <>
      <div className="w-[36px] h-[36px] rounded-full lg:hidden">
        <Image
          className="w-full object-cover h-[36px] rounded-full"
          src={user.avatar}
          preview={false}
          width={"100%"}
          height={"100%"}
          alt={user.firstname + user.lastname}
        />
      </div>
      <div className="w-[66px] h-[66px] rounded-full hidden lg:block">
        <Image
          className="w-full object-cover h-[66px] rounded-full"
          src={user.avatar}
          preview={false}
          width={"100%"}
          height={"100%"}
          alt={user.email}
        />
      </div>
    </>
  );
}

export default function ProfileDetails() {
  const [switchOpen, setSwitchOpen] = useState(false);
  const { logOutUser } = useContext(AuthContext);

  const [loggingOut, setLoggingOut] = useState(false);

  const [logoutOpen, openLogout, closeLogout] = useModal();

  const { user } = useContext(AuthContext);
  const logout = async () => {
    setLoggingOut(true);
    try {
      await Accounts.logout();
      localStorage.removeItem("SETAPAT_AUTH_TOKEN");

      logOutUser();
      return window.location.assign("/accounts/login?next=/profile");
    } catch (error) {
      const err =
        (error as Error).message ?? "Sorry could not log you out try again";
      message.error(err);
    }
  };

  if (!user) return null;

  return (
    <>
      <SetapatConfirmationModal
        title={"Confirm Logout"}
        description={"Are you sure you want to logout?"}
        isOpen={logoutOpen}
        onCancel={closeLogout}
        loadingContinue={loggingOut}
        onContinue={logout}
      />
      <section className="min-h-[75vh] sm:min-h-[100vh]">
        <header className="max-w-[1126px] mx-auto lg:px-4">
          <BackHeaderWithoutArrow title="Profile" />
        </header>
        <section className="text-[#333333] mt-7">
          <div className="max-w-[620px] mx-auto">
            <div className="flex text-sm items-center h-[56px] sm:h-[79px] px-[14px]  bg-[#E3E3E3] font-semibold justify-between">
              <div className="flex items-center gap-[6px]">
                <ProfilePicture />
                <p className="text-sm font-bold md:text-xl">
                  Hi, {user.firstname}
                </p>
              </div>
              <Link href={"/profile/edit"}>
                <button className="flex items-center gap-2">
                  <span className="text-xs font-light sm:font-normal md:text-lg">
                    Edit Profile
                  </span>
                  <span className="inline-flex items-center justify-center w-6 h-6 sm:h-12 md:h-12">
                    <EditIcon
                      className="md:hidden"
                      height={"20px"}
                      width={"20px"}
                    />
                    <EditIcon
                      className="hidden md:inline-block"
                      width={"36px"}
                      height={"36px"}
                    />
                  </span>
                </button>
              </Link>
            </div>

            {/* ===>>===>>=== MY ACCOUNT */}
            <div className="pt-[16px] lg:pt-[20px]">
              <LinedTitle title="My Account" />
              <ul className="relative">
                {AccountLinks.map((link) => (
                  <Link key={link.id} href={link.href}>
                    <ItemLink {...link} />
                  </Link>
                ))}
              </ul>
            </div>

            {/* ===>>===>=== SETINGS======== */}
            <div className="mt-[14px] lg:mt-8">
              <LinedTitle title="My Settings" />
              <ul className="">
                {SettingsLinks.map((link) => (
                  <Link key={link.id} href={link.href}>
                    <ItemLink {...link} />
                  </Link>
                ))}
                <div onClick={() => setSwitchOpen(true)}>
                  <ItemLink
                    title={
                      <p>
                        Switch Account{" "}
                        <span className="text-[#A8A8A8] font-normal">
                          (Desktop View Only)
                        </span>
                      </p>
                    }
                    Icon={SwitchAccountIcon}
                  />
                </div>
              </ul>
            </div>

            {/* ===>>===>>=== LOGOUT/DELETE ACCOUNT */}
            <div className="flex mb-auto text-sm md:text-base mt-[80px] sm:mt-[89px] font-light sm:font-semibold items-center justify-between my-5">
              <button onClick={openLogout}>Logout</button>
              <Link href={"/accounts/confirm-delete"}>
                <button>Delete My Account</button>
              </Link>
            </div>
          </div>
        </section>
      </section>
      <SwitchAccountModal
        isOpen={switchOpen}
        closeModal={() => setSwitchOpen(false)}
      />
    </>
  );
}
