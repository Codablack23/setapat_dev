import { PageSummaryItem, ResizeSummaryItem, TotalCard } from "@/app/setapat-components/SummaryComponents";
import { EDIT_FEE } from "@/lib/constants";
import PageCard from "./PageCard";
import { Data, OrderDetailData, PageSetUp, RevisionCountObject } from "@/lib/interfaces";
import { getDesignTypeDetailsByName } from "@/app/constants/designTypes";
import { designPlans } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { useCallback } from "react";

interface EditFormProps{
    allPages:PageSetUp[],
    order: OrderDetailData
    selectedPage: number[],
    revisions: RevisionCountObject,
    selectPage: (pageNumber: number) => void,
    increaseRevision: (pageNumber: string) => void,
    handleDeleteExtra: (id: number) => void,
    openPayment:()=>void,
    handleSelectResize: (extra: Data & { page: number }) => void,
    editExtras: Data[],
    total:number
}

export default function EditForm({
    allPages,
    order,
    selectedPage,
    selectPage,
    increaseRevision,
    handleDeleteExtra,
    handleSelectResize,
    openPayment,
    editExtras,
    revisions,
    total
}:EditFormProps){


    const getEditFee = useCallback((pageNumber:number)=>{
      const pageSetup = order.pageSetup.find(page =>page.pageNumber == pageNumber)
      const designType  = getDesignTypeDetailsByName(pageSetup?.designType ?? "Flyer")

      if(!designType) return EDIT_FEE;
      const pricing = designPlans[order.designPackage as DesignPlanKeys ?? "basic"].price[designType._class] ?? designPlans.basic.price.A
      return pricing * 0.25;
    },[order])

    return (
        <div className="lg:mt-[118px] max-w-[616px] flex flex-col gap-y-10 mx-auto">

        {allPages.map((page) => (
          <PageCard 
          key={page.id} page={page} 
          order={order} 
          selectedPage={selectedPage} 
          revisions={revisions} 
          selectPage={selectPage} 
          increaseRevision={increaseRevision} 
          handleDeleteExtra={handleDeleteExtra} 
          handleSelectResize={handleSelectResize} 
          editExtras={editExtras} />
        ))}

        {selectedPage.length > 0 && (
          <div>
            <ul>
              {allPages
                .filter((page) => selectedPage.includes(page.pageNumber))
                .map((page) => (
                  <>
                    <PageSummaryItem
                      key={page.pageNumber}
                      designPackage={order.designPackage}
                      pageNumber={page.pageNumber}
                      designType={page.designType}
                      
                      // revisions={revisions[page.pageNumber.toString()]}
                      amount={
                        getEditFee(page.pageNumber) * revisions[page.pageNumber.toString()]
                      }
                    />
                    {editExtras
                      .filter((extra) => extra.page === page.pageNumber)
                      .map((extra,index) => (
                        <ResizeSummaryItem
                          key={extra.id}
                          resizeIndex={index + 1}
                          designType={extra.label}
                          amount={extra.price}
                        />
                      ))}
                  </>
                ))}
            </ul>
            <TotalCard isDark amount={total} />
            <button onClick={openPayment} className="w-full text-white mt-[14px] h-12 md:h-[51px] rounded-lg bg-setapat-black text-base md:text-xl">
              Apply
            </button>
          </div>
        )}
      </div>
    )
}