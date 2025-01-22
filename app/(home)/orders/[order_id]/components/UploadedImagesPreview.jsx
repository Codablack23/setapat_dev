"use client";
import Link from "next/link";
import {useSearchParams, usePathname} from "next/navigation";
import { useEffect, useState } from "react";
import grayclean from "../../../../../public/images/grayspringclean.jpg";
import Image from "next/image";
import Imgtab from "./Imgtab";




//  function UploadedImagesPreview() {
 export default function UploadImagePreview() {
    // const (selectPlan,orderType) = props

  const searchParams = useSearchParams();
  const modal = searchParams.get("modal");
  const pathname = usePathname();

  const [imageCategory,setImageCategory] = useState("pending")
  


  return (
    <>
      {modal && 
        <dialog className="fixed left-0 top-0 w-full h-full mt-10 bg-white bg-opacity-90 z-50 overflow-auto backdrop-blur flex justify-center items-center" >
            <div>
                  {/* <div className="tabs flex  gap-5 mt-96 mb-4">
                      <button className=" bg-gray-300 text-normal border-b-8 border-yellow-400 p-4">IMAGE UPLOAD</button>
                      <button className="bg-gray-300 border-b-8 border-gray-500 p-4" >PREFERENCE UPLOAD</button>
                      <button className=" bg-gray-300 border-b-8 border-gray-500 p-4">DESIGN SAMPLE UPLOAD</button>
                  </div> */}
                                    
                    <Imgtab 
                        imageCategory={imageCategory}
                        selectPlan= {setImageCategory}
                    />

                    {/* button closes the modal */} 
                      <Link href={pathname}>
                    <button type="button" className="right-0 top-0 relative">X</button>
                    </Link>


                    <div className="">
                        <Image src= {grayclean} width={700} height={700} alt="" />
                      </div>
                      {/* next and prev arrows */}
                    <div className="w-12 h-12 relative bottom-80 -mt-10 right-6 rounded-full bg-yellow-400 flex items-center justify-center" ><i class="bi bi-arrow-left"></i></div>
                    <div className="w-12 h-12 relative bottom-80 -mt-10 ml-72 left-96 rounded-full bg-yellow-400 flex items-center justify-center" ><i class="bi bi-arrow-right"></i></div>

                    <button className="w-full bg-black p-2 rounded-md mt-4 mb-8 text-white">
                      Download
                    </button>
             
            </div>
        </dialog>
      }
              
    </>
  )
}

// export default UploadedImagesPreview;
