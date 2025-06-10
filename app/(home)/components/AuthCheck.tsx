"use client";

import {ReactNode, useContext, useEffect } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { Skeleton } from "antd";

interface AuthCheckProps{
    Loader?:ReactNode
    redirectURL?:string,
    children:ReactNode
}

function DefaultLoader(){
    return <Skeleton
    avatar
    active
    paragraph={{rows:7}}
    />
}

export default function AuthCheck(props:AuthCheckProps){
    const {redirectURL,Loader,children} = props
    const {user,loading} = useContext(AuthContext)

    const MainLoader =()=>(
        Loader?
        Loader
        :<DefaultLoader/>
    )

    useEffect(()=>{
        if(!loading && !user){
            window.location.assign(redirectURL?`/accounts/login?next=${redirectURL}`:"/accounts/login")
        }
    },[loading,user,redirectURL])
    return (
        <section>
           {loading?
           <div className="my-6 max-w-[1126px] mx-auto px-4">
             <MainLoader/>
           </div>
           :<>
           {children}
           </>
           }
        </section>
    )
}