'use client';
import { useContext, useState } from "react";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import PageSetupModal from "./PageSetupModal";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import PageSetupViewModal from "./PageSetupView";

export default function PageSetup(){
  const {pageSetup,newOrder} = useContext(OneOffOrderContext)
  const [isOpen, setIsOpen] = useState(false);
  const [pageSetupViewOpen, setPageSetupViewOpen] = useState(false);

  const openModal = ()=>setIsOpen(true);
  const closeModal = ()=>setIsOpen(false);

  const openPageSetupView = ()=>setPageSetupViewOpen(true)
  const closePageSetupView = ()=>setPageSetupViewOpen(false)

    return (
        <>
          {isOpen && <PageSetupModal closeModal={closeModal}/>}
          {pageSetupViewOpen && <PageSetupViewModal closeModal={closePageSetupView}/>}
          <div className="my-[14px] mt-[18px] text-xs">
              <header className="flex items-center px-2 h-6 sm:h-[51px] text-base bg-[#E3E3E3]">
                  <p className="text-xs sm:text-base">{newOrder.designType} Design</p>
                  <p className="italic ml-auto mr-3 text-[10px] sm:font-light sm:text-base">Default</p>
                  <button
                  onClick={openModal}
                  className="bg-black h-5 sm:h-8 rounded-lg sm:rounded-md text-white text-xs sm:text-base px-[23px] sm:px-10">Page Setup</button>
              </header>
              <PageSetupDetailCard {...pageSetup[0]} pages={newOrder.class === "A1"?pageSetup.length:1}/>
              { newOrder.class !== "A1" && pageSetup.length > 1 && (
                  <header className="flex items-center px-2 mt-4 h-6 sm:h-[51px] text-base bg-[#E3E3E3]">
                      <p className="text-xs sm:text-base"> {pageSetup.length - 1 } Extra <b>Page</b> Added</p>
                      <button
                      onClick={openPageSetupView}
                      className="bg-black h-5 ml-auto sm:h-8 rounded-lg sm:rounded-md text-white text-xs sm:text-base px-[23px] sm:px-10">View Page</button>
                  </header>
                )
              }
          </div>
        </>
    )
}