import { Image } from "antd";
import Link from "next/link";

export default function EmptyOrders(){
   return (
     <div>
          <div className="rounded-md bg-[#F0F0F0]">
            <header className="bg-[#707070] rounded-t-md p-2 text-center text-sm sm:text-xl uppercase text-white">No Order</header>
            <div className="p-1 py-4 sm:p-4 flex gap-4">
               <div className="flex-[2]">
                  <div className="relative">
                     <Image preview={false} src="/images/empty-order-image.png" className="sm:object-cover" height={"100%"} width={"100%"} alt="no-order"/>
                     <span className="absolute  bottom-4 left-2 bg-black rounded-md text-white py-1 px-6">
                      0
                    </span>
                  </div>
               </div>
               <div className="sm:flex-[3]">
                  <div className="sm:my-6">
                     <p className="text-[#A8A8A8] w-full text-sm font-semibold">Order Number</p>
                     <div className="items-center text-sm sm:text-base text-[#A8A8A8] rounded-md p-2 bg-[#E3E3E3] flex gap-2 justify-between">
                        <p>0000000000000000</p>
                        <button>
                           <Image src="/icons/copy.png" preview={false} height={24} width={24} alt="copy"/>
                        </button>
                     </div>
                     <p className="text-[#A8A8A8] text-sm font-bold mt-4 sm:mt-6">Design Brief</p>
                     <p className="text-3xl sm:text-5xl font-light text-[#A8A8A8]">No Order!</p>
                     <div className="flex gap-2 items-center my-2 sm:my-6">
                           <button className="h-5 w-5 sm:h-8 sm:w-8">
                              <Image src="/icons/download.png" className="object-cover" height={"100%"} width={"100%"} preview={false} alt="download"/>
                           </button>
                           <button className="h-5 w-5 sm:h-8 sm:w-8">
                              <Image src="/icons/share.png" preview={false} className="object-cover" height={"100%"} width={"100%"} alt="share"/>
                           </button>
                           <button className="h-5 w-5 sm:h-8 sm:w-8">
                              <Image src="/icons/edit.png" preview={false} className="object-cover" height={"100%"} width={"100%"} alt="edit"/>
                           </button>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div className="my-3 flex sm:hidden text-sm px-2 justify-between">
            <div className="text-center">
               <p className="font-bold">0</p>
               <p>Total Designs</p>
            </div>
            <div className="text-center">
               <p className="font-bold">N0</p>
               <p>Total Payment</p>
            </div>
         </div>
         <Link href={"/design-plan/one-off"}>
         <button className="rounded-md px-4 hover:bg-[#F5F5F5] hover:text-[#1A1A1A] py-3 text-white my-8 w-[80%] block mx-auto bg-[#333333] text-sm sm:text-lg transition duration-300 ease-in-out">Order a <b>Design</b></button>
         </Link>
     </div>
   )
}