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
        <section className="mb-24 p-4 md:mx-auto">
          {loading
          ?<Loader/>
          :<ProfileDetails/>
          }
        </section>
    )
}