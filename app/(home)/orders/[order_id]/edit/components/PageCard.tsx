// COMPONENT: Page Card

import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox";
import { ResizeOptionCard } from "@/app/(home)/design-plan/one-off/order-details/components/SelectDesignExtra";
import { SetapatSelectDropdown } from "@/app/(home)/design-plan/one-off/order-details/components/SetapatSelectDropDown";
import { designPlans } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { getDesignTypeDetailsByName } from "@/app/constants/designTypes";
import PlusIcon from "@/app/icons/plus";
import { EDIT_FEE, DESIGN_EXTRAS_OPTIONS, } from "@/lib/constants";
import { OrderDetailData, PageSetUp, RevisionCountObject, Data } from "@/lib/interfaces";
import { useCallback } from "react";

interface Props {
    page: PageSetUp,
    order: OrderDetailData
    selectedPage: number[],
    revisions: RevisionCountObject,
    selectPage: (pageNumber: number) => void,
    increaseRevision: (pageNumber: string) => void,
    handleDeleteExtra: (id: number) => void,
    handleSelectResize: (extra: Data & { page: number }) => void,
    editExtras: Data[]
}
export default function PageCard({
    page,
    selectedPage,
    order, selectPage,
    revisions,
    editExtras,
    increaseRevision,
    handleSelectResize,
    handleDeleteExtra,
}: Props) {
    const pageStr = page.pageNumber.toString();
    const isSelected = selectedPage.includes(page.pageNumber);

      const getEditFee = useCallback((pageNumber:number)=>{
          const pageSetup = order.pageSetup.find(page =>page.pageNumber == pageNumber)
          const designType  = getDesignTypeDetailsByName(pageSetup?.designType ?? "Flyer")
    
          if(!designType) return EDIT_FEE;
          const pricing = designPlans[order.designPackage as DesignPlanKeys ?? "basic"].price[designType._class] ?? designPlans.basic.price.A
          return pricing * 0.25;
        },[order])
    

    return (
        <div key={page.id}>
            <header className="flex gap-x-[11px] items-center px-4 text-lg text-white bg-black rounded-t-lg h-6 md:h-11">
                <p className="text-xs md:uppercase md:text-base">Page {page.pageNumber}</p>
                <p className="ml-auto text-[10px] md:text-base">Edit Page</p>
                <SetapatCheckBox
                    checked={isSelected}
                    onClick={() => selectPage(page.pageNumber)}
                    fillColor="#ffffff"
                    checkColor="#ffffff"
                />
            </header>
            <header className="h-6 md:h-11 text-setapat-black md:bg-[#F0F0F0] flex items-center px-4">
                <p className="text-xs md:text-lg">
                    {page.designType}{" "}
                    <span className="text-[10px] md:text-base font-light capitalize">
                        - {order.designPackage}
                    </span>
                </p>
                <p className="ml-auto text-xs font-black md:text-lg">
                    ₦{getEditFee(page.pageNumber).toLocaleString()}
                </p>
            </header>
            <PageSetupDetailCard
                width={page.width}
                height={page.height}
                paperType={page.paperType}
                orientation={page.orientation}
                unit={page.unit}
                pages={page.pageNumber}
            />
            <div className="mt-[11px] lg:mt-[14px] gap-x-4 flex items-center px-4 border-b md:border-t border-[#A8A8A8] pt-0 pb-2 md:pb-[14px] md:pt-[14px]">
                <p className="text-xs font-medium md:text-lg">Number of Revisions</p>
                <div className="h-9 md:h-[51px] border rounded-md px-[14px] border-setapat-black flex items-center justify-between text-xs md:text-lg max-w-[123px] md:max-w-[191px] flex-1">
                    <div className="flex-1">
                        <p>{revisions[pageStr]}</p>
                    </div>
                    <button
                        disabled={!isSelected}
                        onClick={() => increaseRevision(pageStr)}
                        className="ml-auto disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        <PlusIcon width={24} height={24} className="inline-block md:hidden"/>
                        <PlusIcon width={48} height={48} className="hidden md:inline-block"/>
                    </button>
                </div>
            </div>
            <SetapatSelectDropdown
                disabled={!isSelected}
                value=""
                options={DESIGN_EXTRAS_OPTIONS.map((option) => ({
                    ...option,
                    render() {
                        return (
                            <div className="flex items-center justify-between">
                                <p className="font-normal lg:font-bold">{option.label}</p>
                                <p className="font-black text-right">
                                    ₦{option.price.toLocaleString()}
                                </p>
                            </div>
                        );
                    },
                }))}
                selectOption={(_, record) =>
                    handleSelectResize({ ...record, page: page.pageNumber })
                }
            />
            <div className="mt-[14px]">
                {editExtras
                    .filter((item) => item.page === page.pageNumber)
                    .map((extra) => (
                        <ResizeOptionCard
                            key={extra.id}
                            extra={extra}
                            handleDeleteExtra={() => handleDeleteExtra(extra.id)}
                        />
                    ))}
            </div>
        </div>
    );
};