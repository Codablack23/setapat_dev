"use client";

import {useContext, useEffect} from 'react'
import {AuthContext} from "@/app/contexts/AuthContext";
import ProfileDetails from './components/ProfileDetails';
import Loader from './components/Loader';



export default function Page(){
    const {user,loading} = useContext(AuthContext)

    useEffect(()=>{
        if(!loading && !user){
         window.location.assign(`/accounts/login?next=/profile`)
        }
    },[loading,user])
    return(
        <section className="mb-24 lg:p-0 px-[14px] lg:px-0 md:mx-auto">
          {loading
          ?<Loader/>
          :<ProfileDetails/>
          }
        </section>
    )
}