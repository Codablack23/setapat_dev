import Link from "next/link";

export default function NotFound(){
   return (
    <div className="h-[300px] w-full flex items-center justify-center">
       <div className="text-center">
          <p className="text-3xl my-4 font-bold">Order not found</p>
          <p className="text-xl my-4 font-bold">The Order you are looking for does not exist or has been deleted</p>
          <Link href={"/orders/"}>
           <button className="px-4 py-1 font-medium bg-[#ffcc00] text-lg">Back to Orders</button>
          </Link>
       </div>
    </div>
   )
}