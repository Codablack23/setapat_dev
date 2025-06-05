"use client";

import { Skeleton } from "antd";

export function SampleLoader(){
    return (
        <div className="max-w-[600px]  mx-auto">
            <div className="max-w-[450px] p-2 card mx-auto">
                <div className="mb-8">
                    <Skeleton.Button active block style={{ height: 350 }} />
                </div>
                <div className="flex items-center justify-center gap-x-4">
                    <Skeleton.Button />
                    <Skeleton.Button />
                    <Skeleton.Button />
                </div>
            </div>
        </div>
    )
}