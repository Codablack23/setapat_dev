"use client";

import { BackHeader2 } from "./BackHeader";

interface SetpatModalProps{
    theme?:string,
    title?:React.ReactNode,
    children:React.ReactNode,
    isOpen:boolean,
    closeModal?:()=>any
}
export default function SetapatModal({closeModal,isOpen,children,theme,title}:SetpatModalProps){
  const bg = theme?theme ==="light"?"bg-white":"modal-dark":"modal-dark"
  return(
    <div className={`modal ${isOpen?"":"hidden"} overflow-y-auto px-4 left-0 fixed w-full h-full pt-[50px] sm:pt-[100px] top-0 z-[900] ${bg}`}>
        <div className="main-container">
            <BackHeader2 title={title || "Design Samples"} action={closeModal} />
        </div>
      <div>
      {children}
      </div>
    </div>
  )
}