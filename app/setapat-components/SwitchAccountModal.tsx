/** @format */
"use client";
import Portal from "./Portal";
import { DesignerServiceIcon } from "../icons/designer";
import { SupervisorIcon } from "../icons/supervisor";
import { MouseEventHandler, useCallback, useEffect, useState } from "react";
import Auth from "@/services/Auth";
import Spinner from "../(home)/components/Spinner";
import { useRouter } from "next/navigation";
import { notification } from "antd";

interface SwitchAccountProps {
  isOpen?: boolean;
  closeModal: () => void;
}

export function SwitchAccountModal({
  isOpen,
  closeModal,
  ...otherProps
}: SwitchAccountProps) {
  const [allowedSwitchAccounts, setAllowedSwitchAccounts] = useState(["USER"]);
  const [api, context] = notification.useNotification();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [switchingToDesigner, setSwitchingToDesigner] = useState(false);
  const [switchingToSupervisor, setSwitchingToSupervisor] = useState(false);

  const getAllowedAccountSwitch = useCallback(async () => {
    try {
      const res = await Auth.getAllowedSwitchAccounts();
      console.log({ res });

      if (res.data?.allowed_switch_accounts) {
        setAllowedSwitchAccounts(res.data.allowed_switch_accounts);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllowedAccountSwitch();
  }, [getAllowedAccountSwitch]);

  const switchToDesignerAccount: MouseEventHandler = async (e) => {
    e.stopPropagation();

    const designerUrl =
      process.env.NEXT_PUBLIC_DESIGNER_URL ?? "https://designer.setapat.com";

    if (!allowedSwitchAccounts.includes("DESIGNER")) {
      router.push("/designer/apply");
      return;
    }

    setSwitchingToDesigner(true);
    try {
      const res = await Auth.initiateAccountSwitch("DESIGNER");
      if (!res.data?.token) {
        throw new Error(
          res.message ??
            "An error occurred could not switch to designer account",
        );
      }
      window.location.assign(
        `${designerUrl}/accounts/switch/${res.data.token}`,
      );
    } catch (err) {
      const description =
        (err as Error)?.message ??
        "An error occurred could not switch designer account";
      api.error({
        message: "Account Switch Failed",
        description,
      });
    } finally {
      setSwitchingToDesigner(false);
    }
  };
  const switchToSupervisorAccount: MouseEventHandler = async (e) => {
    e.stopPropagation();

    const supervisorUrl =
      process.env.NEXT_PUBLIC_SUPERVISOR_URL ??
      "https://supervisor.setapat.com";
    setSwitchingToDesigner(true);
    try {
      const res = await Auth.initiateAccountSwitch("SUPERVISOR");
      if (!res.data?.token) {
        throw new Error(
          res.message ??
            "An error occurred could not switch to supervisor account",
        );
      }
      window.location.assign(
        `${supervisorUrl}/accounts/switch/${res.data.token}`,
      );
    } catch (err) {
      const description =
        (err as Error)?.message ??
        "An error occurred could not switch to supervisor account";
      api.error({
        message: "Account Switch Failed",
        description,
      });
    } finally {
      setSwitchingToDesigner(false);
    }
  };

  return (
    <>
      {context}
      <Portal>
        {isOpen && (
          <div
            onClick={closeModal}
            className="fixed top-0 left-0 h-full w-full z-[10000] bg-[rgba(0,0,0,0.1)]"
          />
        )}
        <div
          style={{ transition: "all ease 0.4s" }}
          onClick={closeModal}
          className={`w-full fixed bottom-0 lg:flex lg:h-full justify-center items-center left-0 z-[10001]  ${
            isOpen ? "translate-y-[0%]" : "translate-y-[100%]"
          }`}
        >
          <div className="bg-[#F0F0F0] flex-1 max-w-[616px] pt-2 pb-9 px-4">
            <header className="h-[34px] justify-between lg:h-[51px] flex items-center px-4">
              <p className="text-sm lg:text-xl text-inactive">User Account</p>
              {loading && <Spinner height={24} width={24} />}
            </header>
            <button
              disabled={loading || switchingToDesigner}
              onClick={switchToDesignerAccount}
              className="h-[34px] disabled:cursor-not-allowed disabled:opacity-30 lg:h-[51px] mt-[1px] bg-[#e3e3e3] rounded-t-lg w-full text-setapat-black px-4 flex items-center gap-x-2"
            >
              <DesignerServiceIcon
                className="lg:hidden"
                height={18}
                width={16}
              />
              <DesignerServiceIcon
                className="hidden lg:inline-block"
                height={28}
                width={28}
              />
              <p className="text-xs lg:text-lg">
                Designer{" "}
                <span className="text-[#A8A8A8]">(Desktop View Only)</span>
              </p>
              {switchingToDesigner && (
                <div className="ml-auto">
                  <Spinner height={24} width={24} />
                </div>
              )}
            </button>
            <button
              onClick={switchToSupervisorAccount}
              disabled={
                loading ||
                !allowedSwitchAccounts.includes("SUPERVISOR") ||
                switchingToSupervisor
              }
              className="h-[34px] disabled:cursor-not-allowed disabled:opacity-40 lg:h-[51px] mt-[1px] bg-[#e3e3e3] rounded-b-lg w-full text-setapat-black px-4 flex items-center gap-x-2"
            >
              <SupervisorIcon className="lg:hidden" height={18} width={16} />
              <SupervisorIcon
                className="hidden lg:inline-block"
                height={28}
                width={28}
              />
              <p className="text-xs lg:text-lg">Supervisor</p>
              {switchingToSupervisor && (
                <div className="ml-auto">
                  <Spinner height={24} width={24} />
                </div>
              )}
            </button>
          </div>
        </div>
      </Portal>
    </>
  );
}
