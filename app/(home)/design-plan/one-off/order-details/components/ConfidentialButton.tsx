/** @format */

import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox";
import InfoPopup from "@/app/(home)/components/InfoPopup";
import { Image } from "antd";

interface Props {
  confidential: boolean;
  setConfidential: (confidential: boolean) => void;
  togglePrompt: () => void;
  promptShown: boolean;
}

export default function ConfidentialButton(props: Props) {
  return (
    // ====>====>====> CONFIDENTIAL COMPONENTS ====>===>===>
    <div className="bg-[#E3E3E3] px-[10px] lg:px-[28px] flex h-6 sm:h-12 justify-between items-center">
      <div className="flex items-center justify-between w-full ">
        <div className="flex items-center gap-2 ">
          <SetapatCheckBox
            onClick={() => props.setConfidential(!props.confidential)}
            checked={props.confidential}
          />
          <p className="font-normal lg:font-medium text-xs lg:text-base">
            Mark as Confidential
          </p>
        </div>

        {/* ===>===>===>====> MENU ACTION BUTTON ====>===>====> */}
        <button
          className="ml-auto hidden lg:flex items-center justify-end lg:justify-center pr-0"
          onClick={props.togglePrompt}
        >
          <Image
            src="/icons/info.png"
            className="w-full h-full"
            alt="info"
            preview={false}
          />
        </button>
      </div>

      <InfoPopup
        isOpen={props.promptShown}
        onClose={props.togglePrompt}
        title="Mark as Confidential"
        animationStyle="slide"
        description="Confidential Orders are classified design files that users restrict us permission to share on our site"
      />
    </div>
  );
}
