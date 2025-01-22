"use client";

import { Image } from "antd";
type Gender = "male" | "female"
interface ProfileHeader{
    photoURL:null | string,
    gender:string,
    setPhotoURL :(newURL:string) => void
    setGender:(newGender:Gender)=>void
}

export default function EditProfileHeader(props:ProfileHeader){
    return(
        <header className="flex items-center justify-between">
         {props.photoURL?<div className="h-28 flex items-center justify-center w-28 bg-grey-100 rounded-full">
            <Image
              alt="some image"
              height={"96px"}
              width={"96px"}
              className="rounded-full"
              src="/icons/profile-icon.svg"
            />
          </div>
          :<div className="h-28 flex items-center justify-center w-28 bg-grey-100 rounded-full">
          <Image
            alt="some image"
            height={"96px"}
            width={"96px"}
            className="rounded-full"
            src="/icons/profile-icon.svg"
          />
        </div>  
        }
          <div>
            <div className="flex items-center justify-between">
                <div className="flex gap-3 items-center">
                    <p>Male</p>
                    <button onClick={()=>props.setGender("male")} className="h-6 w-6 border-2 flex items-center justify-center rounded-full border-black">
                       {props.gender.toLowerCase() === "male"
                       ?<span className="h-3 w-3 bg-dark rounded-full"></span>
                       :null}
                    </button>
                </div>
                <div className="flex gap-3 mr-6 items-center">
                    <p>Female</p>
                    <button onClick={()=>props.setGender("female")} className="h-6 w-6 border-2 flex items-center justify-center rounded-full border-black">
                    {props.gender.toLowerCase() === "female"
                     ?<span className="h-3 w-3 bg-dark rounded-full"></span>
                     :null
                    }
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-4 " >
            <span className="text-xs cursor-pointer ">Remove Photo</span>
            <button className="px-5 w-[170px] bg-black my-2 rounded-md py-2 text-white">Change Photo</button>
            </div>

          </div>
        </header>
    )
}