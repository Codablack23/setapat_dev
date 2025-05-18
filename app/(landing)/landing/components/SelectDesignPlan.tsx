import Link from "next/link";

export default function SelectDesignPlan(){
    return (
        <div className="select-design-container my-16 text-center">
            <p className="text-2xl md:text-5xl text-medium text-gray-800">
              Select a <span className="text-2xl md:text-5xl font-bold">design plan</span> that suits your purpose to get started
            </p>
            <div className="md:flex w-full my-6 justify-center items-center">
                <div className="p-2 flex-1">
                  <Link href={"/design-plan/one-off/intro/"}>
                   <button className="font-semibold w-full cursor-pointer p-2 rounded-md bg-yellow-400 text-black">One-Off Plan</button>
                  </Link>  
                   <p className="my-2">Plan for short term design projects</p>
                </div> 
                <div className="p-2 flex-1">
                  <Link href={"/design-plan/customized/intro/"}>
                   <button className="font-semibold w-full cursor-pointer p-2 rounded-md bg-yellow-400 text-black">Customized Plan</button>
                   </Link>  
                   <p className="my-2">Plan for specific design projects</p>
                </div>
             
            </div>
        </div>
    )
}