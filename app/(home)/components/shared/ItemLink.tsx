/** @format */

import RightIcon from "@/app/icons/right-icon";
import { IconProps } from "@/lib/interfaces";
import link from "next/link";
import { useNotificationContext } from "@/app/contexts/notifications";

interface Props {
  id?: number;
  href?: string;
  title: string | React.ReactNode;
  Icon: (props: IconProps) => JSX.Element;
  badge?: boolean;
}

export default function ItemLink(link: Props) {
  const { notifications } = useNotificationContext();

  return (
    <li className="flex px-[14px]  gap-[7px] lg:gap-3 h-9 lg:h-[51px] mb-[7px] hover:bg-[#333333] hover:text-white transition-all text-sm md:text-lg items-center bg-[#F0F0F0] font-bold">
      <span className="relative inline-flex items-center justify-center w-6 h-6 sm:h-9 sm:w-9">
        <link.Icon className="lg:hidden" height={"24px"} width={"24px"} />
        <link.Icon
          className="hidden lg:inline"
          height={"36px"}
          width={"36px"}
        />
        {notifications.all.length > 0 && link.badge && (
          <div className="absolute -top-1 -right-0.5 lg:-top-1 lg:-right-2 w-3 h-3 lg:h-6 lg:w-6 bg-[#FC0101] rounded-full flex items-center justify-center">
            <p className="text-[6px] lg:text-[12px] font-bold text-white">
              {notifications.all.length > 100
                ? "99+"
                : notifications.all.length}
            </p>
          </div>
        )}
      </span>
      <p className="flex items-center font-medium lg:font-bold text-[12px] lg:text-lg">
        {link.title}
      </p>
      <button className="flex items-center justify-center w-6 h-6 ml-auto sm:h-9 sm:w-9 ">
        <RightIcon
          className="hidden lg:inline"
          height={"36px"}
          width={"36px"}
        />
        <RightIcon className="lg:hidden" height={"24px"} width={"24px"} />
      </button>
    </li>
  );
}
