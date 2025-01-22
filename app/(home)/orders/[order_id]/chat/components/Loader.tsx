import { Skeleton } from "antd"

const Loader=()=>(
    <div className="h-[55vh] max-[55vh] overflow-hidden">
        {new Array(3).fill("")
        .map((item,i)=>`chat-loader-${i}-${item}`)
        .map((item)=>(
            <ul key={item} className="bg-[#F0F0F0] justify-end p-4">
            <li className={`w-[55%] my-2`}>
                <Skeleton.Button block active style={{height:"60px"}}/>
            </li>
            <li className={`w-[55%] my-2 ml-auto`}>
                <Skeleton.Button block active style={{height:"60px"}}/>
            </li>
        </ul>
        ))
        }
    </div>
)

export default Loader