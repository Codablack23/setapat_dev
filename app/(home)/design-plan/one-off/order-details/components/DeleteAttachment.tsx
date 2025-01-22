"use client";
import { OrderDetailData } from "@/lib/interfaces";
import { useContext, useState } from "react";
import CircleCloseIcon from "@/app/icons/close-circle";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";


interface Props {
    id:number
}

export default function DeleteAttachmentButton(props:Props){
    const {setBriefAttachment,briefAttachment} = useContext(OrderDetailsContext)
    const [open,setOpen] = useState(false);

    const openModal = ()=>setOpen(true);
    const closeModal = ()=>setOpen(false);


    async function handleSubmit(){
        setBriefAttachment(briefAttachment.filter((_,index)=>index !== props.id ))
        closeModal()
    }

    return (
        <>
           {
            open && (
                <div className="flex px-[14px] items-center justify-center w-full h-full bg-white top-0 left-0 fixed z-[1000]">
                    <div className="flex-1 max-w-[500px] mx-auto">
                        <div className="bg-setapat-black text-white rounded-lg px-16 py-9 text-center">
                            <p className="sm:text-xl border-b pb-4 border-white">
                                Remove Attachment
                            </p>
                            <p className="text-sm sm:text-xl my-2 mb-5">Are you sure you want <br /> to remove this attachment?</p>
                            <button onClick={closeModal} className="bg-white w-full h-12 flex items-center justify-center sm:text-xl text-black rounded-[7px]">Cancel</button>
                        </div>
                        <div className="mt-7">
                            <button onClick={handleSubmit} className="h-12 disabled:opacity-50 sm:h-14 rounded-md bg-primary w-full flex items-center justify-center">
                                <span>Continue</span>
                            </button>
                        </div>
                    </div>
                </div>
            )
           }
            <button onClick={openModal} className="h-6 w-6 sm:h-8 sm:w-8">
                <CircleCloseIcon className="sm:hidden" height={17} width={17} fillColor="#ffffff" />
                <CircleCloseIcon className="hidden sm:inline-block" height={24} width={24} fillColor="#ffffff" />
            </button>
        </>
    )
}