/** @format */

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import {
  PageSetupPreviewItemProps,
  PageSetupSummaryItemProps,
  PageSetupViewModalProps,
} from "@/lib/interfaces";
import { useContext } from "react";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import { designPlans, designTypes } from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import { getOrderTotal, getQuickDeliveryCost } from "../../lib/utils";
import { QuickDeliveryCost } from "../QuickDelivery";
import Footer from "@/app/(home)/Footer";
import { v4 } from "uuid";

function PageSetupSummaryItem(props: PageSetupSummaryItemProps) {
  const getPrice = () => {
    const designObjectType = designTypes.find(
      (designType) => designType.name === props.designType,
    );
    const packagePrices =
      designPlans[props.designPackage as DesignPlanKeys].price;
    if (designObjectType) return packagePrices[designObjectType.class];
    return packagePrices.A;
  };

  return (
    <li
      className={`flex text-sm sm:text-base items-center justify-between font-medium h-6 md:h-11 px-3 lg:px-6 ${
        props.border && "border-y sm:border border-gray-200"
      } ${props.bg && "bg-[#E3E3E3]"}`}
    >
      <div className="flex items-center text-[10px] lg:text-base">
        <p className="font-medium">
          {props.pageNumber}. {props.designType}
        </p>
        <p className="font-light text-[10px] lg:text-[16px] ml-1  capitalize">
          - {props.designPackage}
        </p>
      </div>
      <p className="font-black text-[12px] lg:text-[18px]">
        ₦{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
      </p>
    </li>
  );
}

function PageSetupSummary() {
  const { newOrder, pageSetup } = useContext(OneOffOrderContext);

  const orderTotal = getOrderTotal(newOrder, pageSetup);
  const quickDeliveryCost = getQuickDeliveryCost(newOrder, pageSetup);

  return (
    <div className="mx-auto lg:lg:max-w-[620px] lg:pl-1">
      {pageSetup.map((page, pageNumber) => {
        return (
          <div className="" key={v4()}>
            <PageSetupSummaryItem
              border
              pageNumber={pageNumber + 1}
              key={Math.random()}
              designType={page.designType}
              designPackage={newOrder.designPackage}
            />
          </div>
        );
      })}
      <QuickDeliveryCost
        pages={pageSetup.length}
        quickDelivery={newOrder.quickDelivery}
        quickDeliveryAmount={quickDeliveryCost}
      />
      <div className="flex uppercase lg:capitalize items-center justify-between mb-2 text-black lg:text-white bg-[#E3E3E3] lg:bg-[#333333]  font-normal  h-[24px] lg:h-[44px] px-[10px] lg:px-6 border-2 border-gray-200">
        <p className="uppercase text-[10px] lg:text-lg">Total Cost</p>
        <p className="font-black text-[12px] lg:text-[18px]">₦{orderTotal}</p>
      </div>
    </div>
  );
}

function PageSetupPreviewItem(props: PageSetupPreviewItemProps) {
  const { newOrder } = useContext(OneOffOrderContext);
  const { pageSetup, pageNumber } = props;
  return (
    <div className="lg:pt-14 pb-[30px] lg:pb-0 mx-auto lg:max-w-[618px] lg:pl-1">
      <header className="h-6 md:h-12 bg-[#333333] flex items-center px-4 rounded-t-[7px] capitalize text-white">
        <p className="text-xs uppercase lg:text-lg">page {pageNumber}</p>
      </header>
      <PageSetupSummaryItem
        pageNumber={pageNumber}
        key={Math.random()}
        bg
        designType={pageSetup.designType}
        designPackage={newOrder.designPackage}
      />
      <PageSetupDetailCard pages={pageNumber} {...pageSetup} />
    </div>
  );
}

export default function PageSetupViewModal(props: PageSetupViewModalProps) {
  const { pageSetup } = useContext(OneOffOrderContext);
  return (
    <div className="fixed pt-[60px] lg:pt-[80px] overflow-auto top-0 z-[900] h-full w-full bg-white left-0 right-0">
      <div className="lg:max-w-[1126px] mx-auto px-4 lg:px-0">
        <div className="pt-[13px] lg:pt-[5px] lg:mt-3  lg:pr-0">
          <BackHeader2 title="Page Setup View" action={props.closeModal} />
        </div>
        <section className="max-w-[650px] mx-auto lg:px-0 lg:pl-2">
          {pageSetup.map((page, pageIndex) => (
            <PageSetupPreviewItem
              key={""}
              pageSetup={page}
              pageNumber={pageIndex + 1}
            />
          ))}
          <section className="lg:pt-20 pt-[10px]">
            <PageSetupSummary />
          </section>
        </section>
      </div>
      <Footer />
    </div>
  );
}
