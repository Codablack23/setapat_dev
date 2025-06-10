"use client";

import CircleCloseIcon from "@/app/icons/close-circle";
import TrashIcon from "@/app/icons/trash";
import { useEffect, useRef, useState } from "react";
import { ReactNode } from "react";

interface Props {
    seconds?: number;
    message: ReactNode;
    start: number;
    onClose?: () => void;
}

export function CustomErrorAlert({ seconds = 5, onClose, message, start }: Props) {
    const total = seconds * 1000;
    const [animate, setAnimate] = useState(false);
    const now = Date.now();
    const remainingTime = Math.max(0, total - (now - start));
    const barRef = useRef<HTMLDivElement>(null);
    const alertRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Start the close timer
        const timeout = setTimeout(() => {
            onClose?.();
        }, remainingTime);

        // Trigger animation after mount
        const frame = requestAnimationFrame(() => setAnimate(true));

        return () => {
            clearTimeout(timeout);
            cancelAnimationFrame(frame);
        };
    }, [onClose, remainingTime]);

    useEffect(() => {
        const alertEl = alertRef.current;

        if (!alertEl) return;

        alertEl.animate(
            [
                { transform: "translateX(100%)" },
                { transform: "translateX(0%)" }
            ],
            {
                duration: 100,
                fill: "forwards"
            }
        );
        return () => {
            alertEl.animate(
                [
                    { transform: "translateX(0%)" },
                    { transform: "translateX(100%)" }
                ],
                {
                    duration: 600,
                    fill: "forwards"
                }
            );
        };
    }, []);

    return (
        <div
            style={{ transition: "all ease 0.4s" }}
            ref={alertRef}
            className="relative md:w-full bg-error text-white shadow-sm rounded-md p-4 py-5 font-medium text-sm z-[1000000]"
        >
            <div className="flex items-center gap-x-2">
                <div className="items-center justify-center hidden lg:flex">
                    <CircleCloseIcon height={36} width={36} fillColor="#fff" />
                </div>
                 <div className="flex items-center justify-center lg:hidden">
                    <CircleCloseIcon height={24} width={24} fillColor="#fff" />
                </div>
                <div className="md:max-w-[320px] px-5">
                    <p className="text-sm font-semibold sm:text-lg">Error!</p>
                    <p className="text-xs sm:text-sm">{message}</p>
                </div>
            </div>
            <button onClick={onClose} className="absolute top-2 right-2">
                <TrashIcon height={16} width={16} />
            </button>

            <div
                ref={barRef}
                className="absolute h-2 bg-[rgba(250,250,250,0.75)] -bottom-1 left-0 right-0 rounded-bl-md origin-left"
                style={{
                    // Delay the shrinking until the component has mounted
                    transform: animate ? "scaleX(0)" : "scaleX(1)",
                    transition: `transform ${remainingTime}ms linear`
                }}
            />
        </div>
    );
}
