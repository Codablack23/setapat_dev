/** @format */

"use client";
import { useContext, useState } from "react";
import CircleCloseIcon from "@/app/icons/close-circle";
import { generateFullUnit } from "@/utils/helpers";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import ContinueButton from "./ContinueButton";
import PageDesignExtraSelector from "./PageDesignExtraSelector";
import { ResizeExtra, ResizeExtraItem } from "@/lib/interfaces";
import useModal from "@/hooks/useModal";
import ConfirmationModal from "@/app/(home)/components/ConfirmationModal";

interface Data {
  [key: string]: any;
}

interface DesignExtraItemProps {
  index: number;
  extra: ResizeExtraItem;
  removeDesignExtra: (id: string) => void;
}
interface DesignExtraSelectorProps {
  openExtraSelector: () => void;
}

function DesignExtraItem({
  index,
  extra,
  removeDesignExtra,
}: DesignExtraItemProps) {
  return (
    <div className="my-2 " key={`designExtra-${index}`}>
      <header className="bg-[#E3E3E3] flex justify-between items-center text-sm sm:text-base pl-[14px] pr-3 lg:pr-[20px] h-6 sm:h-12">
        <div className="flex items-center gap-1 ">
          <p className="font-medium">Resize {extra.page} - </p>
          <p className="text-xs font-light lg:text-base">
            {" "}
            {extra.design_type}{" "}
            <span>
              ({extra.width}x{extra.height}
              {generateFullUnit(extra.unit)})
            </span>
          </p>
        </div>

        <div className="flex items-center gap-[14px]">
          <p className="ml-auto text-xs font-black sm:text-base">
            ₦
            {parseFloat(extra.price.toString()).toLocaleString(undefined, {
              maximumFractionDigits: 4,
            })}
          </p>
          <div className="">
            <button
              onClick={() => removeDesignExtra(extra.id)}
              className="flex items-center justify-center w-6 h-6"
            >
              <CircleCloseIcon
                height={26}
                width={26}
                className="hidden lg:block"
              />
              <CircleCloseIcon
                height={19}
                width={19}
                className="block lg:hidden"
              />
            </button>
          </div>
        </div>
      </header>

      <section
        className={`px-2 h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] flex items-center gap-[1px] `}
      >
        <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-[2] bg-white capitalize text-[9px] sm:text-base">
          <p>{extra.design_type}</p>
        </div>
        <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
          <p>
            {extra.width} x {extra.height}
          </p>
        </div>
        <div className="h-4 flex items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
          <p>{generateFullUnit(extra.unit)}</p>
        </div>
        <div className="lg:w-[42px] w-[22px] h-4 sm:h-8 flex justify-center items-center">
          {extra.width < extra.height ? (
            <div className="flex items-center h-[16px] w-[11px] sm:h-[30px] sm:w-[22px] bg-[#A8A8A8]"></div>
          ) : (
            <div className="flex items-center h-[11px] w-[16px] sm:h-[22px] sm:w-[30px] bg-[#A8A8A8]"></div>
          )}
        </div>
        <div className="flex items-center h-4 sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] sm:text-base">
          <p>page {extra?.order_page?.page_number} </p>
        </div>
      </section>
    </div>
  );
}

export default function DesignExtraSelector(props: DesignExtraSelectorProps) {
  const { designExtras, updateDesignExtras, briefAttachment, designBrief } =
    useContext(OrderDetailsContext);

  const [currentId, setCurrentId] = useState<string | null>(null);

  const [confirmationOpen, openConfirmation, closeConfirmation] =
    useModal(false);
  const removeDesignExtras = () => {
    const updatedExtras = designExtras.filter(
      (extra) => extra.id !== currentId
    );
    updateDesignExtras(updatedExtras);
    setCurrentId(null);
    closeConfirmation();
  };

  const handleRemoveDesignExtras = (id: string) => {
    openConfirmation();
    setCurrentId(id);
  };

  const isResizeActive =
    designBrief.trim().length > 0 || briefAttachment.length > 0;

  return (
    <>
      {confirmationOpen && (
        <ConfirmationModal
          onCancel={closeConfirmation}
          onContinue={removeDesignExtras}
          title="Delete Resize Option"
          description="Are you sure you want to remove this resize extra"
        />
      )}
      <div className="my-4 mt-[55px] lg:mt-20">
        <header className="bg-[#333333] lg:px-4 px-[15px] rounded-t-md h-[24px] lg:h-[44px] flex items-center  text-white text-[12px] lg:text-lg uppercase">
          <p className="font-normal">ADD DESIGN EXTRAS</p>
        </header>
        <p className="text-xs pl-[15px] lg:pl-0 lg:text-lg uppercase my-2">
          Resize design for multipurpose use
        </p>
        <div className="my-2">
          <PageDesignExtraSelector
            disabled={!isResizeActive}
            openSelector={props.openExtraSelector}
          />
        </div>
        {designExtras.length > 0 &&
          [
            ...designExtras.sort(
              (a, b) =>
                Number(a.order_page?.page_number) -
                Number(b.order_page?.page_number)
            ),
          ]
            .sort((a, b) => a.page - b.page)
            .map((extra, index) => (
              <DesignExtraItem
                key={`design-extra-${index}`}
                index={index}
                extra={extra}
                removeDesignExtra={handleRemoveDesignExtras}
              />
            ))}
        {designExtras.length > 0 && (
          <>
            <ContinueButton isValid={isResizeActive} />
          </>
        )}
      </div>
    </>
  );
}
