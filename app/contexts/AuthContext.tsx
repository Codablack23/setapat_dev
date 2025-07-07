'use client';
import Accounts from "@/services/Accounts";
import { ReactNode, useCallback, useEffect, useState } from "react";
import { createContext } from "react";

interface UserData {
  [key: string]: any;
}
interface AuthContext {
  user: null | UserData,
  userDetail: null | UserData,
  setUser: (user: UserData) => void;
  logOutUser: () => void;
  refetch: () => void;
  loading: boolean
}

export const AuthContext = createContext<AuthContext>({
  user: null,
  loading: true,
  setUser: (user: UserData) => { },
  logOutUser: () => { },
  refetch: () => { },
  userDetail: null
})

export default function AuthContextProvider(props: { children: ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null)
  const [userDetail, setUserDetail] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)

  const getUser = useCallback(async () => {
    const res = await Accounts.getAuthState()
    setLoading(false)
    setUser(res.data?.user)
    setUserDetail(res.data?.userDetail)
  }, [])

  useEffect(() => {
    getUser()
  }, [getUser])

  const logOutUser = () => setUser(null)


  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        userDetail,
        logOutUser,
        setUser,
        refetch: getUser
      }}>
      {props.children}
    </AuthContext.Provider>
  )
}