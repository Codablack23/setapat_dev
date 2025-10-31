/** @format */

import ArrowLeftIcon from "@/app/icons/arrow-left";
import ArrowRightIcon from "@/app/icons/arrow-right";

interface OrderSubmissionNavigatorProps {
  format: string;
  page: string | number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  is_resize?: boolean;
  resize_page?: number;
  nextPage: () => void;
  prevPage: () => void;
}

export function OrderSubmissionNavigator({
  is_resize = false,
  ...props
}: OrderSubmissionNavigatorProps) {
  return (
    <section
      className={`px-2 h-6 sm:h-11 text-gray-400 bg-[#F0F0F0] flex items-center justify-between gap-[1px]`}
    >
      <div className="flex gap-[1px] flex-[3]">
        <div className="h-4 flex w-[70px] lg:w-[127px] items-center sm:h-8 pl-[7px] sm:pl-[14px] flex-1 bg-white capitalize text-[9px] lg:text-base">
          <p className="font-normal text-black">{props.format.toUpperCase()}</p>
        </div>
        <div className="h-4 flex w-[68px] lg:w-[110px] items-center sm:h-8 pl-[7px] sm:pl-[14px] bg-white text-[9px] sm:text-base">
          <p></p>
        </div>
      </div>

      <div className="flex items-center flex-[3] justify-between lg:pr-[10px]">
        <div
          onClick={props.prevPage}
          className="flex items-end text-right cursor-pointer pl-1 capitalize text-[9px] sm:text-base"
        >
          <ArrowLeftIcon
            iconColor={props.hasPrevPage ? undefined : "#a8a8a8"}
            className="hidden lg:block"
            width={20}
            height={20}
          />
          <ArrowLeftIcon
            iconColor={props.hasPrevPage ? undefined : "#a8a8a8"}
            className="lg:hidden"
          />
        </div>
        <div className=" lg:w-[140px] text-center">
          <p className="text-[10px] lg:text-[18px] text-black">
            {is_resize && props.resize_page ? (
              <span>Resize {props.resize_page}</span>
            ) : (
              <span>Page {props.page}</span>
            )}
          </p>
        </div>
        <div
          onClick={props.nextPage}
          className="flex items-center cursor-pointer capitalize text-[9px] sm:text-base"
        >
          <button className="h-6 w-6 flex justify-center items-center">
            <ArrowRightIcon
              iconColor={props.hasNextPage ? undefined : "#a8a8a8"}
              className="hidden lg:block"
              width={20}
              height={20}
            />
          </button>
          <button className="h-6 w-6 flex justify-center items-center">
            <ArrowRightIcon
              iconColor={props.hasNextPage ? undefined : "#a8a8a8"}
              className="lg:hidden"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
