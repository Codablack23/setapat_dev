"use client"

import { useState, useEffect } from "react";
import CircleCloseIcon from "../icons/close-circle";
import TrashIcon from "../icons/trash";

interface Props {
    seconds?: number;
}

export function CustomAlert({ seconds = 5 }: Props) {

    const [elapsed, setElapsed] = useState(0);
    const total = seconds * 1000; // convert to ms

    useEffect(() => {
        const start = Date.now();

        const interval = setInterval(() => {
            const now = Date.now();
            const timePassed = now - start;

            if (timePassed >= total) {
                setElapsed(total);
                clearInterval(interval);
            } else {
                setElapsed(timePassed);
            }
        }, 50); // smooth updates

        return () => clearInterval(interval);
    }, [total,]);

    const percentDone = Math.min(100, (elapsed / total) * 100);

    return (
        <div className="bg-error text-white fixed top-4 right-4 shadow-sm rounded-md min-w-[100px] p-4 py-5 font-medium text-sm z-[1000000]">
            <div className="flex items-center gap-x-2">
                <div className="flex items-center justify-center">
                    <CircleCloseIcon height={36} width={36} fillColor="#fff" />
                </div>
                <div>
                    <p className="text-lg font-semibold">Error!</p>
                    <p>Please login to continue with action</p>
                </div>
            </div>
            <button className="absolute top-2 right-2"><TrashIcon height={16} width={16} /></button>
            <div style={{ width: `${100 - percentDone}%`, transition: "width ease 0.1s" }} className="absolute h-2 bg-[rgba(250,250,250,0.75)] bottom-0 left-0 rounded-bl-md"></div>
        </div>
    )
}