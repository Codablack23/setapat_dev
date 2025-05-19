/** @format */

"use client";
import { Image } from "antd";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import { Data, OrderDetailData, PageSetUp, RevisionCountObject } from "@/lib/interfaces";
import { PageSummaryItem, ResizeSummaryItem, TotalCard } from "@/app/setapat-components/SummaryComponents";
import { EDIT_FEE } from "@/lib/constants";
import { PaymentResizeSummaryItem } from '../../../../../setapat-components/SummaryComponents';
import { generateFullUnit } from "@/utils/helpers";
import SetapatLoader from "@/app/setapat-components/SetapatLoader";

interface PaymentProps {
    revisions: RevisionCountObject,
    order: OrderDetailData,
    handleSubmit:()=>void,
    submitting:boolean,
    total: number,
    editExtras: Data[],
    selectedPage: number[]
}
export default function Payment({
    order,
    revisions,
    total,
    editExtras,
    handleSubmit,
    submitting,
    selectedPage
}: PaymentProps) {
    return (
        <>
           {submitting && (<SetapatLoader/>)}
            <BackHeader2 title="EDIT PAGE SETUP" />
            <div className="mt-[86px] pl-8 grid grid-cols-8">
                <div className="col-span-4">
                    <p className="text-xl">Use A Voucher</p>
                    <form className="flex h-[51px] mt-3">
                        <input type="text" placeholder="Enter Voucher Code" className="flex-1 px-4 border border-black rounded-l-lg" />
                        <button type="button" className="bg-[#A8A8A8] text-[#FFFCFC] min-w-[185px] rounded-r-lg">Apply</button>
                    </form>
                    <div className="hidden mx-auto mt-12 lg:block">
						<div className="flex items-center w-full gap-4 mx-auto my-4">
							<div className="h-16 rounded-md flex items-center justify-center gap-[15px] mx-auto">
								<div className="w-[140px] h-[84px] shadow-md mx-auto flex items-center justify-center rounded-[7px]">
									<Image
										alt="flutterwave"
										height={"84px"}
										width={"96px"}
										preview={false}
										className="object-cover rounded-md"
										src="/flutterwave-logo.svg"
									/>
								</div>
								<p className="text-[#A8A8A8] italic ml-auto text-base">
									Payment secured by Flutterwave
								</p>
							</div>
						</div>
					</div>

                </div>
                <div className="col-span-1"/>
                <div className="col-span-3">
                    <header className="bg-[#F0F0F0] border-b-[10px] border-setapat-black h-[69px] flex items-center justify-center">
                        <p className="text-2xl font-bold">Order Items</p>
                    </header>
                    <ul className="mt-[38px]">
                        {order.pageSetup
                            .filter((page) => selectedPage.includes(page.pageNumber))
                            .map((page) => (
                                <>
                                    <PageSummaryItem
                                        key={page.pageNumber}
                                        designPackage={order.designPackage}
                                        pageNumber={page.pageNumber}
                                        designType={page.designType}
                                        revisions={revisions[page.pageNumber.toString()]}
                                        amount={
                                            EDIT_FEE * revisions[page.pageNumber.toString()]
                                        }
                                    />
                                    {editExtras
                                        .filter((extra) => extra.page === page.pageNumber)
                                        .map((extra) => (
                                            <PaymentResizeSummaryItem
                                                key={extra.id}
                                                title={`${extra.label} (${extra.height}x${extra.width}${generateFullUnit(extra.unit)})`}
                                                amount={extra.price}
                                            />
                                        ))}
                                </>
                            ))}
                    </ul>
                    <div className="mt-6">
                        <TotalCard isDark amount={total}/>
                    </div>
                    <button onClick={handleSubmit} className="flex bg-primary h-[51px] justify-center items-center text-xl rounded-[7px] w-full mt-[14px] text-setapat-black">
                        Pay <span className="px-1 font-black ">₦{total.toLocaleString()}</span>
                    </button>
                </div>
            </div>
        </>
    );
}
