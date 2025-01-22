import {Image,Space,Input} from "antd";

export default function PaymentMethods(){
    return (
        <>
         <header className="flex items-center gap-3 border px-4 border-gray-700 rounded-md">
            <button className="h-[21px] w-[21px] rounded-full flex items-center justify-center border border-black">
               <span className="block bg-black h-3 w-3 rounded-full"></span>
            </button>
            <p className="font-medium text-xs sm:text-base">Pay With</p>
            <Image
            alt="mastercard"
            height={40}
            width={40}
            className="rounded-md"
            src="/images/mastercard.svg"
            />
            <div className="ml-auto">
               <p className="text-[#A8A8A8] sm:text-black sm:font-medium text-xs sm:text-base">xxxx xxxx xxxx 123</p>
            </div>
           </header>
         <div className="max-w-[242px] sm:max-w-[83.33%] sm:w-10/12 mx-auto mt-6 ">
            <header className="my-3 flex items-center">
                <p className="text-xs sm:text-lg font-bold">Add Card</p>
                <p className="text-[#A8A8A8] italic ml-auto text-xs">Payment secured by Flutterwave</p>
            </header>
           <div className="flex items-center my-4 gap-4 w-full">
             <div className="sm:h-16 rounded-md">
                <Image
                alt="mastercard"
                height={"100%"}
                width={"100%"}
                className="rounded-md object-cover"
                preview={false}
                src="/images/mastercard.svg"
                />
             </div> <div className="sm:h-16 rounded-md">
                <Image
                alt="visa"
                height={"100%"}
                width={"100%"}
                className="rounded-md object-cover"
                preview={false}
                src="/images/visa.svg"
                />
             </div>
             <div className="sm:h-16 rounded-md">
                <Image
                alt="verve"
                height={"100%"}
                width={"100%"}
                className="rounded-md object-cover"
                preview={false}
                src="/images/verve.png"
                />
             </div>
             <div className="sm:h-16 rounded-md">
                <Image
                alt="flutterwave"
                height={"100%"}
                width={"100%"}
                preview={false}
                className="rounded-md object-cover"
                src="/images/flutterwave-logo.png"
                />
             </div>
           </div>
         </div>
           <div className="mb-4 max-w-[242px] sm:max-w-[100%] mx-auto">
              <p className="my-2 text-xs sm:text-base">Use A Voucher</p>
              <Space.Compact  style={{ width: '100%' }}>
                <Input  placeholder="Enter Voucher Code" />
                <button className="bg-gray-300 text-white text-sm sm:text-base px-8 rounded-r-md py-1">Apply</button>
             </Space.Compact>
           </div>
        </>
    )
}