/** @format */

import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";
import { WidthField, HeightField, OrientationField } from "./components";
import usePageSetup from "../../hooks/usePageSetup";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import { useContext, useEffect, useState } from "react";
import CircleCloseIcon from "@/app/icons/close-circle";
import ConfirmationModal from "../PackageModal";
import PageSetupDesignType from "./PageSetupDesignType";
import useModal from "@/hooks/useModal";
import Link from "next/link";
import Portal from "@/app/setapat-components/Portal";
import RateCard from "@/app/(home)/plans-pricing/components/RateCard";
import PlansAndPricingPage from "@/app/(home)/plans-pricing/components/PlansAndPricingPage";

interface Props {
  pageNumber: number;
  pageIndex: number;
}

interface PageSetupFormHeaderProps {
  pageNumber: number;
  pageIndex: number;
  removePage: (pageIndex: number) => void;
}

interface PageSetupFormDesignTypeProps {
  designType: string;
  pageNumber: number;
  updateDesignType: (type: string) => void;
}

function PageSetupFormHeader(props: PageSetupFormHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { pageNumber, pageIndex, removePage } = props;
  const { pageSetup: allPagesSetup } = useContext(OneOffOrderContext);
  const pages = allPagesSetup.length;
  if (pageNumber > 1) {
    return (
      <>
        {isOpen && (
          <ConfirmationModal
            title={`Page ${pageNumber}`}
            description="Are you sure you want to remove this page?"
            onCancel={() => {
              setIsOpen(false);
            }}
            onContinue={() => {
              removePage(pageIndex);
              setIsOpen(false);
            }}
          />
        )}
        <header className="bg-[#333333] text-white justify-between rounded-t-[7px] px-4 mb-4 h-[24px] lg:h-[44px] flex items-center text-lg mt-6">
          <p className="uppercase text-[12px] lg:text-[20px]">
            Page {pageNumber}
          </p>
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center justify-center"
          >
            <CircleCloseIcon
              fillColor="white"
              width={20}
              height={20}
              className="lg:hidden"
            />
            <CircleCloseIcon
              fillColor="white"
              width={30}
              height={30}
              className="hidden lg:block"
            />
          </button>
        </header>
      </>
    );
  }
  if (pages > 1) {
    return (
      <header className="bg-[#333333] text-white justify-between rounded-t-[7px] px-[14px] lg:mb-4 h-[24px] lg:h-[44px] flex items-center text-lg">
        <p className="uppercase text-[12px] lg:text-[20px]">
          Page {pageNumber}
        </p>
      </header>
    );
  }
  return null;
}

function PageSetupFormDesignType(props: PageSetupFormDesignTypeProps) {
  if (props.pageNumber > 1) {
    return (
      <div className="">
        <PageSetupDesignType
          titleShown
          currentDesignType={props.designType}
          handleSelectDesignType={props.updateDesignType}
        />
      </div>
    );
  }
  return (
    <header className="flex items-center mb-[10px] lg:mb-[13px] justify-between pt-[7px] lg:pt-0">
      <p className="text-lg pl-2 lg:pl-[20px] lg:text-[48px] lg:font-light font-normal text-black lg:text-setapat-black">
        {props.designType}
      </p>
      <p className="text-sm sm:text-base">
        <i>Default</i>
      </p>
    </header>
  );
}

export default function PageSetupForm(props: Props) {
  const { newOrder } = useContext(OneOffOrderContext);
  const [pricingShown, openPricing, closePricing] = useModal(false);
  const { pageNumber, pageIndex } = props;
  const {
    width,
    height,
    unit,
    orientation,
    paperType,
    setWidth,
    setHeight,
    updatePaperType,
    getDesignOptions,
    updateDesignType,
    designType,
    updateUnit,
    designClassConfirmation,
    closeConfirmation,
    selectDesignType,
    stagedDesignClass,
    stagedDesignPrice,
    stagedDesignType,
    removePage,
    setOrientation,
  } = usePageSetup(props.pageNumber);

  const data = getDesignOptions();

  const hasCustom = data._paperSizesOptions
    .map((item) => item.value)
    .includes("custom");

  return (
    <>
      {pricingShown && (
        <div className="fixed pt-[80px] lg:pt-[100px] top-0 left-0 w-full h-full overflow-auto bg-white z-[10000000]">
          <PlansAndPricingPage onClose={closePricing} />
        </div>
      )}
      {designClassConfirmation && (
        <ConfirmationModal
          title="Different Design Class"
          description={
            <>
              <p className="text-sm lg:text-lg">
                This design type falls under a different class, pricing & all
                extra charges apply.
              </p>
              <button onClick={openPricing} className="text-sm lg:text-lg">
                See our <span className="text-primary">Plans & Pricing</span>{" "}
                For Details
              </button>
            </>
          }
          onCancel={closeConfirmation}
          showCancelButton={true}
          onContinue={selectDesignType}
        />
      )}
      <div className="max-w-[630px]  lg:pt-14 mx-auto">
        <div className="lg:pl-2">
          <PageSetupFormHeader
            removePage={removePage}
            pageIndex={pageIndex}
            pageNumber={pageNumber}
          />
        </div>

        <div className="lg:pl-2">
          <PageSetupFormDesignType
            updateDesignType={updateDesignType}
            pageNumber={pageNumber}
            designType={designType}
          />
        </div>

        <div className="pb-4 lg:py-[30px] lg:ml-2">
          <SetapatDropDown
            value={paperType}
            className="px-2"
            onSelect={updatePaperType}
            options={[
              ...data?._paperSizesOptions,
              ...(!hasCustom ? [{ label: "Custom", value: "custom" }] : []),
            ]}
          />
        </div>

        <div className="pl-2 grid grid-cols-2 gap-2 lg:pl-[16px]">
          <div className="text-sm font-bold sm:text-base">
            <WidthField
              paperType={paperType}
              handleInput={setWidth}
              value={width}
            />
            <div className="mb-[7px] sm:mb-[14px]"></div>
            <HeightField
              paperType={paperType}
              handleInput={setHeight}
              value={height}
            />
          </div>

          <div className="text-xs lg:text-lg ">
            <div className="flex-1 font-normal lg:font-bold">
              <SetapatDropDown
                value={unit}
                containerClass="text-[12px] lg:text-[18px]"
                className="px-2"
                onSelect={(value, option) => {
                  if (option?.disabled) return false;
                  updateUnit(value);
                }}
                options={[
                  ...data._unitsOptions.map((option) => {
                    if (option?.disabled && paperType !== "custom")
                      return option;
                    return {
                      ...option,
                      disabled: false,
                    };
                  }),
                ]}
              />
            </div>
            <div className="mb-[7px] sm:mb-[14px]"></div>
            <div className="text-sm lg:flex-1 sm:text-base">
              <OrientationField
                orientation={orientation}
                changeOrientation={setOrientation}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
