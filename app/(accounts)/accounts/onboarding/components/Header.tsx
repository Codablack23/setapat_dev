
"use client";

import { Image } from "antd";
type Gender = "male" | "female"
interface AccountHeader{
    photoURL:null | string,
    gender:string,
    setPhotoURL :(newURL:string) => void
    setGender:(newGender:Gender)=>void
}

export default function EditAccountHeader(props:AccountHeader){
    return(
        <header className="flex items-center justify-between mr-[20px] md:mr-auto">
         {props.photoURL?<div className="h-28 flex items-center justify-center w-28 bg-grey-100 rounded-full">
            <Image
              alt="some image"
              height={"96px"}
              width={"96px"}
              className="rounded-full"
              preview={false}
              src="/icons/profile-placeholder.png"
            />
          </div>
          :<div className="h-28 flex items-center justify-center w-28 bg-grey-100 rounded-full">
          <Image
            alt="some image"
            height={"96px"}
            width={"96px"}
            preview={false}
            className="rounded-full h-10 w-10 md:h-24 md:w-24"
            src="/icons/profile-placeholder.png"
          />
        </div>  
        }
          <div>
            <div className="flex items-center justify-between">
                <div className="flex gap-3 items-center">
                    <p className="text-base md:text-lg">Male</p>
                    <button onClick={()=>props.setGender("male")} className="h-6 w-6 border-2 bg-setapat-black flex items-center justify-center rounded-full border-setapat-black">
                       {props.gender?.toLowerCase() === "male"
                       ?<span className="h-3 w-3 bg-white rounded-full"></span>
                       :null}
                    </button>
                </div>
                <div className="flex gap-3 mr-6 items-center">
                    <p className="text-base md:text-lg">Female</p>
                    <button onClick={()=>props.setGender("female")} className="h-6 w-6 border-2 bg-setapat-black flex items-center justify-center rounded-full border-setapat-black">
                    {props.gender.toLowerCase() === "female"
                     ?<span className="h-3 w-3 bg-white rounded-full"></span>
                     :null
                    }
                    </button>
                </div>
            </div>

            <div className="flex items-center gap-4 " >
              <span className="text-xs cursor-pointer ">Remove Photo</span>
              <button className="px-2 md:px-5 w-[153px] md:w-[170px] bg-black my-2 text-base md:text-lg rounded-md py-2 text-white">Change Photo</button>
            </div>

          </div>
        </header>
    )
}
