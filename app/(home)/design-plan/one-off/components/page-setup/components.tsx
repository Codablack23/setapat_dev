/** @format */

import ArrowLeftIcon from "@/app/icons/arrow-left";
import Pencil from "@/app/icons/pencil";
import { Orientation } from "../../interfaces";
import { useState } from "react";
import EditIcon from "@/app/icons/edit";
import PlusIcon from "@/app/icons/plus";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";

interface HeaderProps {
  action: () => void;
}

interface WidthFieldProps {
  value: number | string;
  paperType: string;
  handleInput: (value: number) => void;
}

interface OrientationFieldProps {
  orientation: Orientation;
  changeOrientation: (orientation: Orientation) => void;
}
interface PagesFieldProps {
  addPage: () => void;
  pages: number;
}
export const Header = (props: HeaderProps) => (
  <>
    <header className="flex h-[56] items-center items center">
      <button onClick={props.action}>
        <ArrowLeftIcon />
      </button>
      <p className="text-base font-medium ml-4 md:hidden">Back</p>
      <p className="text-base font-light sm:font-medium ml-auto md:ml-[136px]">
        PAGE SETUP
      </p>
    </header>
  </>
);
export const WidthField = (props: WidthFieldProps) => {
  const [editable, setEditable] = useState(false);
  return (
    <div className="flex-1 sm:text-base md:text-lg">
      <div className="flex gap-2 sm:gap-0 justify-between items-center">
        <div className="sm:flex-1">
          <p className="font-[400] lg:font-medium text-[12px] lg:text-[18px]">
            Width
          </p>
        </div>
        <div className="flex-1  max-w-[155px] px-[14px] flex lg:min-h-[51px] min-h-[36px] items-center border rounded-md border-setapat-black">
          <input
            onChange={(e) => props.handleInput(parseFloat(e.target.value))}
            readOnly={props.paperType !== "custom" && !editable}
            type="number"
            value={props.value}
            className="w-full rounded-md outline-0 text-base lg:font-bold font-normal lg:text-lg"
          />
          {props.paperType === "custom" && (
            <button onClick={() => setEditable((prev) => !prev)}>
              <Pencil height={32} width={32} className="hidden lg:block" />
              <Pencil height={24} width={24} className="lg:hidden" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
export const HeightField = (props: WidthFieldProps) => {
  const [editable, setEditable] = useState(false);
  return (
    <div className="flex-1 text-xs sm:text-sm md:text-lg">
      <div className="flex gap-[4px] sm:gap-0 justify-between items-center">
        <div className="sm:flex-1">
          <p className="font-[400] lg:font-medium text-[12px] lg:text-[18px]">
            Height
          </p>
        </div>
        <div className="flex-1 max-w-[155px] px-[14px] lg:px-[14px] lg:min-h-[51px] min-h-[36px] flex items-center border rounded-md border-setapat-black">
          <input
            type="number"
            onChange={(e) => props.handleInput(parseFloat(e.target.value))}
            readOnly={props.paperType !== "custom" || !editable}
            value={props.value}
            className="w-full outline-0 font-normal lg:font-bold text-xs lg:text-[18px]"
          />
          {props.paperType === "custom" && (
            <button onClick={() => setEditable((prev) => !prev)}>
              <Pencil height={32} width={32} className="hidden lg:block" />
              <Pencil height={24} width={24} className="lg:hidden" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const OrientationField = (props: OrientationFieldProps) => (
  <div className="flex lg:gap-2 items-center justify-between lg:justify-normal">
    <p className="lg:hidden font-[400] lg:font-medium text-[12px] lg:text-[18px]">
      Orientation
    </p>
    <div className="flex gap-[7px]">
      <button
        onClick={() => props.changeOrientation("portrait")}
        className="p-1 flex items-center h-[36px] w-[36px] lg:h-[51px] lg:w-[51px] justify-center rounded-md border border-[#A8A8A8]"
      >
        <span
          className={`inline-block h-6 w-4 lg:h-[33px] lg:w-[24px] ${
            props.orientation === "portrait"
              ? "bg-setapat-black"
              : "bg-[#A8A8A8]"
          } `}
        ></span>
      </button>
      <button
        onClick={() => props.changeOrientation("landscape")}
        className="p-1 flex items-center h-9 w-9 sm:h-[51px] sm:w-[51px] justify-center rounded-md border border-[#A8A8A8]"
      >
        <span
          className={`inline-block h-4 w-6 sm:h-6 sm:w-[33px]  ${
            props.orientation === "landscape"
              ? "bg-setapat-black"
              : "bg-[#A8A8A8]"
          } `}
        ></span>
      </button>
    </div>
    <p className="hidden lg:block text-[12px] font-[400] lg:text-[18px] lg:font-[500]">
      Orientation
    </p>
  </div>
);

export const PagesField = (props: PagesFieldProps) => (
  <>
    <div className="flex text-xs  lg:text-lg gap-2  lg:gap-[16px] items-center lg:min-h-[65px] min-h-[42px] lg:pt-[14px]">
      <div className="">
        <p className="font-normal lg:font-medium lg:w-full">Number of Pages</p>
      </div>
      <div className="flex-1 flex border pr-[14px] max-w-[123px] lg:max-w-[155px] lg:min-h-[51px] min-h-[36px] border-setapat-black rounded-md items-center font-normal lg:font-bold">
        <p className="w-full pl-[14px] text-[12px] lg:text-[18px]">
          {props.pages}
        </p>
        <button
          onClick={props.addPage}
          className="flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9"
        >
          <PlusIcon className="hidden sm:inline-block" height={48} width={48} />
          <PlusIcon className="sm:hidden" height={24} width={24} />
        </button>
      </div>
    </div>
  </>
);
