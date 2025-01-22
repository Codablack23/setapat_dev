import SearchIcon from "@/app/icons/search";
import SetapatLogo from "@/app/icons/setapat logo";

interface Props {
    order_id: string;
    active?:boolean
}

function Chat(props:Props){
    return (
        <li className={`${props.active?"bg-[#F0F0F0]":""} mb-2 py-4 p-2 flex cursor-pointer`}>
        <div className="flex items-center gap-4">
             <div className="card h-10 bg-white rounded-full w-10 flex items-center justify-center">
                     <SetapatLogo
                         height={60}
                         width={60}
                     />
             </div>
             <div>
                 <p className="font-bold text-base flex items-center gap-2">
                    <span>{props.order_id}</span>
                    <span className="inline-flex justify-center items-center rounded-full  h-4 w-4 text-xs bg-[#ffcc00]">3</span>
                </p>
                 <p className="flex items-center gap-1 text-xs italic">Please take a look at some samples</p>
             </div>
        </div>
        <div className="ml-auto">
            <p className="text-sm mt-1">9:45am</p>
        </div>
     </li>
    )
}

export default function AllChats(){
    return (
        <aside className="absolute top-6 w-[35%] h-[75vh] overflow-auto">
            <div className="flex sticky top-0 p-4 gap-2 items-center bg-[#F0F0F0]">
                <div className="flex-1">
                    <input style={{background:"none",outline:"none"}} type="text" className="w-full" placeholder="Search with id number" />
                </div>
                <button>
                    <SearchIcon
                        height={28}
                        width={24}
                    />
                </button>
            </div>
            <ul className="mt-4">
                <Chat active order_id="SAOPBL16720240001"/>
                <Chat order_id="SAOPBL16720240001"/>
                <Chat order_id="SAOPBL16720240001"/>
            </ul>
        </aside>
    )
}