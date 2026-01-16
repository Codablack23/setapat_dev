/** @format */

import SetapatModal from "@/app/(home)/components/shared/Modal";
import {
  DesignPage,
  OrderDetailData,
  ResizeExtraItem,
} from "@/lib/interfaces";
import { useContext, useEffect, useMemo, useState } from "react";
import { Data, Orientation } from "../interfaces";
import {
  designTypes,
  designPlans,
  A1_DESIGNS,
  UnitsType,
} from "@/app/constants";
import { DesignPlanKeys } from "@/app/constants/design-plans";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { generateFullUnit, parseJSON } from "@/utils/helpers";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import {
  DiscountCard,
  QuickDelivery,
} from "@/app/(home)/design-plan/one-off/components/QuickDelivery";
import { CssSyntaxError } from "postcss";

interface PageSetupViewModalProps {
  isOpen: boolean;
  closeModal: () => void;
}
interface PageSetupViewItemProps {
  pageSetup: DesignPage;
  isA1?: boolean;
  isEdit?: boolean;
  resizeExtras?: ResizeExtraItem[];
  pageNumber: number;
  editIndex?: number;
  revisions?: number;
  order?: OrderDetailData;
}

function PageSummaryItem(props: PageSetupViewItemProps) {
  const { order, voucher } = useContext(OrderDetailContext);

  const { design_package: designPackage, design_type: orderDesignType } =
    order as OrderDetailData;

  const getPrice = () => {
    if (props.isEdit) {
      const designObjectType = designTypes.find(
        (designType) => designType.name == props.pageSetup.design_type
      );
      const packagePrices = designPlans[designPackage as DesignPlanKeys]?.price;
      if (designObjectType)
        return (
          packagePrices?.[designObjectType.class] *
          (props.isA1 ? (order?.pages.length as number) : 1) *
          0.25 *
          (props.revisions ?? 1)
        );
      return (
        packagePrices.A *
        (props.isA1 ? (order?.pages.length as number) : 1) *
        0.25 *
        (props.revisions ?? 1)
      );
    }

    const designObjectType = designTypes.find(
      (designType) => designType.name == props.pageSetup.design_type
    );
    const packagePrices =
      designPlans[designPackage.toLowerCase() as DesignPlanKeys]?.price;
    if (designObjectType) {
      const designPrice =
        packagePrices[designObjectType.class] *
        (props.isA1 ? (order?.pages.length as number) : 1);
      return designPrice;
    }

    const designPrice =
      packagePrices.A * (props.isA1 ? (order?.pages.length as number) : 1);
    return designPrice;
  };

  const themeColor = props.isEdit ? "bg-primary" : "lg:bg-[#f0f0f0]";

  return (
    <li
      className={`flex items-center justify-between  font-medium ${themeColor} h-[24px] lg:h-[44px] px-3 lg:px-4`}
    >
      <div className="flex items-center text-sm sm:text-base">
        <p className="text-xs font-medium lg:text-lg">
          <span>{props.pageNumber}.</span> {""}
          {props.pageSetup.design_type} {""}{" "}
          {props.isEdit && `(Edit ${props.editIndex})`}
        </p>
        <p className="font-light text-[10px] lg:text-base ml-1 capitalize">
          {!props.isEdit ? "  " + "" : ""}
        </p>

        <p className="font-light text-[10px] md:mt-0 lg:text-base ml-1 capitalize">
          - {order?.design_package.toLowerCase()}{" "}
          {props.revisions &&
            `(${props.revisions} Revision${props.revisions > 1 ? "s" : ""})`}
        </p>
      </div>
      <p className="text-xs font-black lg:text-lg">
        ₦{getPrice().toLocaleString(undefined, { maximumFractionDigits: 4 })}
      </p>
    </li>
  );
}
function EditPageSummaryItem(
  props: PageSetupViewItemProps & { amount: number }
) {
  const { order } = useContext(OrderDetailContext);

  const amount = props.amount * (props.revisions ?? 0);

  const themeColor = "bg-primary";

  return (
    <li
      className={`flex items-center justify-between  font-medium ${themeColor} h-[24px] lg:h-[44px] px-3 lg:px-4`}
    >
      <div className="flex items-center text-sm sm:text-base">
        <p className="text-xs font-medium lg:text-lg">
          <span>{props.pageNumber}.</span> {""}
          {props.pageSetup.design_type} {""}{" "}
          {props.isEdit && `(Edit ${props.editIndex})`}
        </p>
        <p className="font-light text-[10px] lg:text-base ml-1 capitalize">
          {!props.isEdit ? "  " + "" : ""}
        </p>

        <p className="font-light text-[10px] md:mt-0 lg:text-base ml-1 capitalize">
          - {order?.design_package.toLowerCase()}{" "}
          {props.revisions &&
            `(${props.revisions} Revision${props.revisions > 1 ? "s" : ""})`}
        </p>
      </div>
      <p className="text-xs font-black lg:text-lg">
        ₦{amount.toLocaleString(undefined, { maximumFractionDigits: 4 })}
      </p>
    </li>
  );
}

function PageSetupViewItem(props: PageSetupViewItemProps) {
  const { order } = useContext(OrderDetailContext);
  const extras = order?.resize_extras.filter((item) => Boolean(!item.edit_page)) ?? [];

  const designExtraList = extras.filter(
    (extra) => extra?.order_page?.page_number === props.pageNumber
  );
  CssSyntaxError;
  const isA1Design = A1_DESIGNS.includes(
    order?.design_type.toLowerCase() as string
  );

  const getHeader = () => {
    if (isA1Design) {
      return (
        <header className="h-6 lg:h-12 flex uppercase items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">
          Page {props.pageSetup.page_number} - {order?.pages.length}
        </header>
      );
    }
    return (
      <header className="h-6 lg:h-12 flex uppercase items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">
        Page {props.pageSetup.page_number}
      </header>
    );
  };

  return (
    <div className="mb-[14px]">
      {getHeader()}
      <div className="my-[1px]">
        <PageSummaryItem
          isA1={props.isA1}
          isEdit={props.isEdit}
          pageNumber={props.pageSetup.page_number}
          // revisions={props.revisions[page.pageNumber.toString()]}
          pageSetup={props.pageSetup}
        />
      </div>
      <PageSetupDetailCard
        isEdit={props.isEdit}
        width={props.pageSetup.width.toString()}
        height={props.pageSetup.height.toString()}
        paperType={props.pageSetup.paper_type}
        orientation={props.pageSetup.orientation.toLowerCase() as Orientation}
        unit={props.pageSetup.unit as UnitsType}
        pages={props.pageNumber}
      />
      {designExtraList.map((extra, index) => (
        <DesignExtraItem
          extra={extra}
          resizeIndex={index + 1}
          key={`${Math.random() * props.pageNumber}`}
        />
      ))}
    </div>
  );
}
function EditPageSetupViewItem(
  props: PageSetupViewItemProps & { amount: number; editId: string,prevIndex?:number }
) {
  const { order } = useContext(OrderDetailContext);


  console.log(props.editId)

  console.log({
	resize:order?.resize_extras
  })

  const resize = order?.resize_extras.filter(
    (extra) =>
	  Boolean(extra.edit_page) &&
      extra.order_page.page_number === props.pageNumber
      && extra.edit_page?.order_edit?.id == props.editId
  );

  

  return (
    <div className="mb-[14px]">
      <div className="my-[1px]">
        {
          // props.order?.order_edits.length > 1 ? () : ""
        }
        <EditPageSummaryItem
          isA1={props.isA1}
          amount={props.amount}
          editIndex={props.editIndex}
          isEdit={props.isEdit}
          pageNumber={props.pageNumber}
          pageSetup={props.pageSetup}
          revisions={props.revisions}
        />
      </div>
      <PageSetupDetailCard
        isEdit={props.isEdit}
        width={props.pageSetup.width.toString()}
        height={props.pageSetup.height.toString()}
        paperType={props.pageSetup.paper_type}
        orientation={props.pageSetup.orientation.toLowerCase() as Orientation}
        unit={props.pageSetup.unit as UnitsType}
        pages={props.pageNumber}
      />
      {resize?.map((extra, index) => {
        return (
          <DesignExtraItem
            isEdit={props.isEdit}
            extra={extra}
            resizeIndex={index + 1 + (props.prevIndex ?? 0)}
            key={`${Math.random() * props.pageNumber}`}
          />
        );
      })}
    </div>
  );
}

interface ExtraItemProps {
  extra: ResizeExtraItem;
  resizeIndex?: number;
  isEdit?: boolean;
}

function DesignExtraItem({ extra, isEdit, resizeIndex }: ExtraItemProps) {
  const bgColor = isEdit ? "bg-primary" : "bg-[#f0f0f0]";

  return (
    <div className={`my-2`}>
      <header
        className={`mb-[1px] flex ${bgColor} justify-between items-center text-sm sm:text-base pl-[14px] pr-3 lg:pr-4 h-6 sm:h-11`}
      >
        <p className="text-xs font-medium lg:text-lg">
          Resize {resizeIndex} {""}
          <span className="font-light text-[10px] lg:text-base capitalize">
            - {""}
            {extra.design_type}{" "}
            <span>
              ({extra.width}x{extra.height}
              {generateFullUnit(extra.unit)})
            </span>
          </span>
        </p>
        <p className="ml-auto text-xs font-black lg:text-lg">
          ₦
          {extra.price.toLocaleString(undefined, {
            maximumFractionDigits: 4,
          })}
        </p>
      </header>
      <div>
        <PageSetupDetailCard
          isEdit={isEdit}
          width={extra.width}
          height={extra.height}
          paperType={extra.design_type}
          orientation={extra.width > extra.height ? "landscape" : "portrait"}
          unit={extra.unit as UnitsType}
          pages={extra.order_page.page_number ?? 1}
        />
      </div>
    </div>
  );
}

function Total() {
  const { amount, orderEditTotal } = useContext(OrderDetailContext);
  return (
    <div className="flex uppercase md:capitalize justify-between mt-2 mb-2 text-[#333333] bg-[#f0f0f0] text-sm sm:text-lg items-center h-6 lg:h-11  pl-[14px] pr-3 lg:px-4">
      <p className="uppercase leading-tight text-[10px] lg:text-lg">
        Total Cost
      </p>
      <p className="text-xs font-black sm:text-lg">
        ₦
        {(amount + orderEditTotal).toLocaleString(undefined, {
          maximumFractionDigits: 4,
        })}
      </p>
    </div>
  );
}

function PageSetupViewModal(props: PageSetupViewModalProps) {
  const { order } = useContext(OrderDetailContext);
  const {
    pages: pageSetup,
    quick_delivery: quickDelivery,
    design_package: designPackage,
  } = order as OrderDetailData;

  const getFullPrice = (orderDesignType: string) => {
    const designObjectType = designTypes.find(
      (designType) => designType.name == orderDesignType
    );
    const packagePrices =
      designPlans[designPackage.toLowerCase() as DesignPlanKeys]?.price;
    if (designObjectType) return packagePrices[designObjectType.class];
    return packagePrices.A;
  };

  const quickDeliveryAmount = pageSetup
    .map((page) => getFullPrice(page.design_type) * 0.25)
    .reduce((acc, price) => acc + price, 0);

  const modalProps = {
    ...props,
    theme: "light",
    title: <p className="lg:font-medium">PAGE VIEW</p>,
  };

  const isA1Design = A1_DESIGNS.includes(
    order?.design_type.toLowerCase() as string
  );

  const editResizes = useMemo(() => {
    if (!order) return [];
    return order.resize_extras.filter((item) => Boolean(!!item.edit_page));
  }, [order]);  
  
  const nonEditResizes = useMemo(() => {
    if (!order) return [];
    return order.resize_extras.filter((item) => Boolean(!item.edit_page));
  }, [order]);

  useEffect(() => {
    window.scrollBy(0, 0);
  }, [props]);

  const discountAmount = useMemo(() => {
    if (!order?.discount) return 0;
    if (order?.discount?.type == "PERCENTAGE") {
      const totalPrice = order?.pages.reduce((total, b) => total + b.price, 0);
      totalPrice - totalPrice * (parseFloat(order.discount.amount) / 100);
    }
    return order?.used_discount.amount;
  }, [order]);

  return (
    <SetapatModal {...modalProps}>
      <section className="max-w-[625px] lg:pt-10 lg:pl-2 mx-auto pb-[200px]">
        {!isA1Design ? (
          [...pageSetup]
            .sort((pageA, pageB) => pageA.page_number - pageB.page_number)
            .map((page, pageNumber) => (
              <>
                <PageSetupViewItem
                  key={pageNumber}
                  pageNumber={page.page_number}
                  pageSetup={page}
                />

                {order?.order_edits.map((edit, editIdx) => {
                  const pageOriginalResizesCount = nonEditResizes.filter(
                    (extra) => extra.order_page.page_number === page.page_number
                  ).length;

                  const previousEditsResizesCount = order.order_edits
                    .slice(0, editIdx)
                    .reduce((count, prevEdit) => {
                      const prevEditResizes = editResizes.filter(
                        (extra) =>
                          extra.order_page.page_number === page.page_number &&
                          extra.edit_page?.order_edit?.id === prevEdit.id
                      );
                      return count + prevEditResizes.length;
                    }, 0);

                  const prevIndex =
                    pageOriginalResizesCount + previousEditsResizesCount;

                  return edit.pages
                    .filter((editPage) => editPage.page == page.page_number)
                    .map((editPage) => {
                      return (
                        <EditPageSetupViewItem
                          key={edit.id}
                          editId={edit.id}
                          pageNumber={page.page_number}
                          isEdit
                          amount={editPage.price}
                          revisions={editPage.revisions}
                          editIndex={editIdx + 1}
                          pageSetup={page}
                          prevIndex={prevIndex}
                          resizeExtras={editResizes.filter(
                            (extra) =>
                              extra.order_page.page_number == editPage.page &&
                              extra.edit_page?.order_edit?.id === edit.id
                          )}
                        />
                      );
                    });
                })}
              </>
            ))
        ) : (
          <PageSetupViewItem
            isA1={isA1Design}
            pageNumber={1}
            pageSetup={pageSetup[0]}
          />
        )}

        <div className="border-b border-[#A8A8A8] mt-[14px] mb-[14px] lg:mb-[7px]"></div>

        <QuickDelivery
          type="fill"
          quickDelivery={quickDelivery}
          quickDeliveryAmount={quickDeliveryAmount}
          pages={pageSetup.length}
        />
        <DiscountCard
          type="fill"
          amount={discountAmount ?? 0}
          percentage={parseFloat(order?.discount?.amount ?? "0")}
          discountActive={!!order?.discount}
          discountType={order?.discount?.type ?? "FLAT"}
        />
        <div className="mt-7 lg:mt-10"></div>
        <Total />
        <ExtraPageTerms />
      </section>
    </SetapatModal>
  );
}

function ExtraPageTerms() {
  return (
    <section>
      <header className="h-6 mt-4 lg:h-12 flex items-center bg-setapat-black rounded-t-[7px] px-4 text-xs lg:text-lg text-white">
        EXTRA PAGE TERMS
      </header>
      <div className="lg:my-0 pt-[7px] text-black text-xs sm:text-xl">
        <p>
          Design is one page (one-sided). Use the <b>Plus Icon</b> button to add
          more pages <b>(Charges Apply)</b> and specify in the corresponding
          contents in the <b>“Design Brief”</b> text field.
        </p>
        <p className="lg:mt-6 my-[14px]">
          <b>NB:</b> Every extra page will incur additional{" "}
          <b>six hours (6hrs)</b> to the default delivery time across packages.
          <br />
          That is <b>six hours 6 hours per extra page.</b>
        </p>

        <p className="text-[12px] lg:text-[20px] font-normal pb-[14px] lg:pb-[25px]">
          <b>Quick Delivery</b> charges apply per page at{" "}
          <b>four hours (4hrs) per extra page</b>.
        </p>
      </div>
    </section>
  );
}

export default function ViewPageSetup() {
  const { order } = useContext(OrderDetailContext);
  const { pages } = order as OrderDetailData;

  const [open, setOpen] = useState(false);
  const openModal = () => setOpen(true);
  const closeModal = () => setOpen(false);

  return (
    <>
      <PageSetupViewModal closeModal={closeModal} isOpen={open} />
      <div className="flex items-center gap-2">
        <button
          onClick={openModal}
          className="card-inner inline-flex lg:min-w-[298px] min-w-[175px] items-center rounded-lg px-4 h-8 md:h-12"
        >
          <i className="mr-2 text-xl bi bi-eye-fill"></i>
          <span className="text-xs sm:text-base">View Page Setup</span>
        </button>
        <div className="text-[10px] leading-3 sm:text-sm">
          <p>Added</p>
          <p>
            ({pages.length} {pages.length > 1 ? "Items" : "Item"})
          </p>
        </div>
      </div>
    </>
  );
}
