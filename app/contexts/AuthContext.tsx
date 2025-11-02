"use client";
import Accounts from "@/services/Auth";
import { Gender } from "@/services/User";
import { partial } from "lodash";
import { ReactNode, useCallback, useEffect, useState } from "react";
import { createContext } from "react";

export interface UserData {
  firstname: string;
  id: string;
  avatar: string;
  lastname: string;
  telegram_handle?: string;
  gender?: Gender;
  reason?: string;
  phone_number: string;
  email: string;
}
interface AuthContext {
  user: null | UserData;
  userDetail: null | UserData;
  setUser: (user: UserData) => void;
  updateUser: (value: Partial<UserData>) => void;
  logOutUser: () => void;
  refetch: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContext>({
  user: null,
  loading: true,
  setUser: (user: UserData) => {},
  updateUser: (user) => {},
  logOutUser: () => {},
  refetch: () => {},
  userDetail: null,
});

export default function AuthContextProvider(props: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [userDetail, setUserDetail] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const updateUser = useCallback((value: Partial<UserData>) => {
    setUser((prev) => ({
      ...prev!,
      ...value,
    }));
  }, []);

  const getUser = useCallback(async () => {
    try {
      const res = await Accounts.getAuthState();
      if (res.data.user) {
        setUser(res.data?.user);
        setUserDetail(res.data?.user);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getUser();
  }, [getUser]);

  const logOutUser = () => setUser(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        userDetail,
        logOutUser,
        setUser: updateUser,
        updateUser,
        refetch: getUser,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
}
