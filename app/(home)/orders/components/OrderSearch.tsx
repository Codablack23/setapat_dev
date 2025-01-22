import SearchIcon from "@/app/icons/search";

interface Props {
    searchOrder:(query:string)=>void;
}
export default function OrderSearch(props: Props) {
    return(
        <div className="h-14 sm:h-15 my-[14px] w-full">
        <div className="flex 100 bg-[#F0F0F0] p-1 px-[14px] w-full rounded-md  items-center">
            <input onChange={(e)=>props.searchOrder(e.target.value.toLowerCase())} type="text" placeholder="Search with order number" className="bg-transparent w-11/12 p-2 placeholder:text-[rgba(115,113,113,0.87)]  text-[rgba(115,113,113,0.87)] text-[16px] sm:text-lg outline-none"  />
            <button className="ml-auto hidden sm:block">
                <SearchIcon height={36} width={36}/>
            </button>
            <button className="ml-auto sm:hidden">
                <SearchIcon height={24} width={24}/>
            </button>
        </div>
    </div>
    )
}