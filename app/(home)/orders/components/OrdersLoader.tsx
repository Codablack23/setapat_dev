import { Skeleton } from "antd";

export default function OrdersLoader(){
    return(
     <>
     <div className="max-h-[300px] mb-4 overflow-y-auto">
      { new Array(4).fill("")
       .map((item,i)=>`${item}-loader-${i+1}`)
       .map((item)=>(
        <div className="grid grid-cols-5 my-6 gap-3" key={item}>
        <div className="col-span-3">
            <Skeleton.Button block active shape="square"
            style={{
                height:"200px"
            }}
            />
        </div>
        <div className="col-span-2">
            <Skeleton
            active
            paragraph={{rows:7}}
            />
        </div>
       </div>
       ))}
     </div>
      <Skeleton.Button block active shape="square"
            style={{
                height:"50px"
      }}
      />
     </>
    )
}