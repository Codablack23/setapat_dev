"use client";

import { Skeleton } from "antd";

export default function OrderDetailLoader(){
    return (
        <div className="grid md:grid-cols-2 max-w-[1126px] mx-auto px-4 gap-8 my-5">
           <div>
             <div className="my-2">
               <Skeleton active paragraph={{rows:1}}/>
             </div>
             <div className="my-5">
               <Skeleton.Button block
               active
               style={{
                height:"300px"
               }}
               />
             </div>
             <Skeleton.Button block
             active
               style={{
                height:"50px"
               }}
               />
           </div>
           <div>
            <div className="my-5">
              <Skeleton active paragraph={{rows:8}}/>
            </div>
           </div>
        </div>
    )
}