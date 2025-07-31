/** @format */
import { generateFullUnit } from "@/utils/helpers";
import { Data } from "@/lib/interfaces";
import { ReactNode } from "react";

interface PageSetupViewItemProps {
    designType: string,
    designPackage: string,
    showEdit?:boolean,
    amount: number,
    revisions?:number
    pageNumber: number;
}
interface ResizeSummaryItem {
    designType: string,
    resizeIndex:number,
    amount: number,
}

export function PageSummaryItem(props: PageSetupViewItemProps) {
    return (
        <li
            className={`flex items-center justify-between border border-[#f0f0f0] font-medium h-[24px] lg:h-[44px] px-3 lg:px-4`}>
            <div className="flex items-center text-sm sm:text-base">
                <p className="text-xs font-normal md:font-medium lg:text-lg">
                    {props.pageNumber}. {props.designType} {props .revisions && `(${props.revisions})`}
                </p>
                <p className="font-light text-[10px]  md:mt-0 lg:text-base ml-1 capitalize">
                    - {props.designPackage} {props.showEdit && ` (Edit)`}
                </p> 
            </div>
            <p className="text-xs font-black lg:text-lg">
                ₦{props.amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
            </p>
        </li>
    );
}
export function ResizeSummaryItem(props: ResizeSummaryItem) {
    return (
        <li
            className={`flex items-center justify-between border border-[#f0f0f0] font-medium h-[24px] lg:h-[44px] px-3 lg:px-4`}>
            <div className="flex items-center text-sm sm:text-base">
                <p className="text-xs font-normal md:font-medium lg:text-lg">
                   Resize {props.resizeIndex}
                </p>
                <p className="font-light text-[10px] md:text-base ml-1 capitalize">
                    - {props.designType} 
                </p> 
            </div>
            <p className="text-xs font-black lg:text-lg">
                ₦{props.amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
            </p>
        </li>
    );
}
export function PaymentResizeSummaryItem({title,amount}: {title:ReactNode,amount:number}) {
    return (
        <li
            className={`flex items-center justify-between border border-[#f0f0f0] font-medium h-[24px] lg:h-[44px] px-3 lg:px-4`}>
            <div className="flex items-center text-sm sm:text-base">
                <p className="text-xs font-normal md:font-medium lg:text-lg">
                   Resize Cost
                </p>
                <p className="font-light text-[10px] lg:text-base ml-1 capitalize">
                    - {title} 
                </p> 
            </div>
            <p className="text-xs font-black lg:text-lg">
                ₦{amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
            </p>
        </li>
    );
}


interface ExtraItemProps {
    extra: Data;
}

export function DesignExtraItemCard({ extra }: ExtraItemProps) {
    return (
        <div className="">
            <header className="bg-[#f0f0f0] mb-[1px] flex justify-between items-center text-sm sm:text-base pl-[14px] pr-3 lg:pr-4 h-6 sm:h-11">
                <p className="text-xs font-normal md:font-medium sm:text-base">
                    {extra.label} -{" "}
                    <span className="text-xs font-light lg:text-sm">Resize</span>
                </p>
                <p className="ml-auto text-xs font-black lg:text-lg">
                    ₦
                    {parseFloat(extra.price).toLocaleString(undefined, {
                        maximumFractionDigits: 4,
                    })}
                </p>
            </header>
            <section
                className={`px-2 h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] flex items-center gap-[1px] `}>
                <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
                    <p>{extra.label}</p>
                </div>
                <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white text-[9px] sm:text-base">
                    <p>
                        {extra.width} x {extra.height}
                    </p>
                </div>
                <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
                    <p>{generateFullUnit(extra.unit)}</p>
                </div>
                <div className="px-[5px] h-4 sm:h-8 flex items-center">
                    {extra.orientation === "portrait" ? (
                        <div className="flex items-center h-[16px] w-[11px] sm:h-[30px] sm:w-[22px] bg-[#A8A8A8]"></div>
                    ) : (
                        <div className="flex items-center h-[11px] w-[16px] sm:h-[30px] sm:w-[40px] bg-[#A8A8A8]"></div>
                    )}
                </div>
                <div className="flex items-center h-4 sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
                    <p>page {extra.page} </p>
                </div>
            </section>
        </div>
    );
}

export function TotalCard({ amount, isDark }: { amount: number, isDark?: boolean }) {

    if (isDark) {
        return (
            <div className="flex uppercase md:capitalize justify-between bg-[#333333] text-[#f0f0f0] text-sm sm:text-lg items-center h-6 lg:h-11  pl-[14px] pr-3 lg:px-4">
                <p className="uppercase leading-tight text-[10px] lg:text-lg">
                    Total Cost
                </p>
                <p className="text-xs font-black sm:text-lg">
                    ₦{amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                </p>
            </div>
        )
    }

    return (
        <div className="flex uppercase md:capitalize justify-between mt-2 mb-2 text-[#333333] bg-[#E3E3E3] text-sm sm:text-lg items-center h-6 lg:h-11  pl-[14px] pr-3 lg:px-4">
            <p className="uppercase leading-tight text-[10px] lg:text-lg">
                Total Cost
            </p>
            <p className="text-xs font-black sm:text-lg">
                ₦{amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
            </p>
        </div>
    );
}




