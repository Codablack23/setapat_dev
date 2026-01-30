"use client";

import SetapatLogo from "@/app/icons/setapat logo";
import Auth from "@/services/Auth";
import { useParams, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";

export default function Page() {
  const { switch_token } = useParams<{ switch_token: string }>();
  const router = useRouter();

  const hasExchanged = useRef(false);

  const exchangeSwitchToken = useCallback(async () => {
    if (!switch_token) return;

    // Prevent double execution (StrictMode)
    if (hasExchanged.current) return;
    hasExchanged.current = true;

    try {
      const res = await Auth.verifySwitchToken(switch_token);

      if (res.status !== "success") {
        throw new Error(res.message ?? "Switch failed");
      }

      if (!res.data?.token) {
        throw new Error("No token returned from server");
      }

      // Clear previous session
      localStorage.removeItem("SETAPAT_AUTH_TOKEN");

      // Store new session token
      localStorage.setItem("SETAPAT_AUTH_TOKEN", res.data.token);

      // Redirect user into new account
      router.replace("/");
    } catch (error) {
      console.error("Switch token exchange failed:", error);

      // Redirect safely
      router.replace("/accounts/login");
    }
  }, [switch_token, router]);

  useEffect(() => {
    exchangeSwitchToken();
  }, [exchangeSwitchToken]);

  return (
    <div className="h-[80vh] flex items-center justify-center">
      <div className="text-center space-y-3">
        <div className="relative flex items-center justify-center h-[90px] w-[90px] mx-auto">
          <SetapatLogo width={70} height={70} />

          <div className="absolute inset-0 border-[3px] rounded-full border-gray-300" />

          <div className="absolute inset-0 rotating-animation border-[3px] rounded-full border-l-primary border-t-primary" />
        </div>

        <p className="text-sm text-gray-600 font-medium">
          Switching Account...
        </p>
      </div>
    </div>
  );
}
