"use client";

import { Skeleton } from "antd";

export default function OrderDetailLoader(){
    return (
        <div className="mx-auto sm:max-w-[600px] md:max-w-[1126px] px-4 grid md:grid-cols-2 gap-8 my-5">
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