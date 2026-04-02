import { useContext, useState, useMemo } from "react";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import { DesignPlanData, designPlans, designPlansData } from "@/app/constants";
import SetapatCheckBox from "@/app/(home)/components/SetapatCheckbox";
import ConfirmationModal from "./PackageModal";
import ContinueButton from "./ContinueButton";
import InfoPopup from "@/app/(home)/components/InfoPopup";
import { DateTime } from "luxon";
import {
  ListItemProps,
  PackageItemProps,
  QuickDelivery,
} from "@/lib/interfaces";

function QuickDeliveryCard(
  props: QuickDelivery & { isDisabled?: boolean; onDisabledClick?: () => void },
) {
  const {
    quickDelivery,
    handleSetQuickDelivery,
    quickDeliveryPrice,
    isDisabled,
    onDisabledClick,
  } = props;
  return (
    <li
      className={`flex px-4 lg:px-[28px] mt-[7px] bg-[#E3E3E3] h-6 py-[3px] sm:h-11 lg:py-[10px] justify-between items-center ${
        isDisabled ? "cursor-pointer" : ""
      }`}
      style={{ color: isDisabled ? "#A8A8A8" : "inherit" }}
      onClick={isDisabled ? onDisabledClick : undefined}
    >
      <div className="flex gap-[4px] lg:gap-[8px] accent-[#E3E3E3] items-center">
        <SetapatCheckBox
          checked={quickDelivery && !isDisabled}
          onClick={isDisabled ? (onDisabledClick || (() => {})) : handleSetQuickDelivery}
          checkColor={isDisabled ? "#A8A8A8" : undefined}
          disabled={isDisabled}
        />
        <p className="lg:ml-1 text-xs sm:text-base font-normal sm:font-medium">
          Quick Delivery (6hrs or Less)
        </p>
      </div>
      <p className="text-xs sm:text-base font-black">
        ₦{quickDeliveryPrice.toLocaleString()}
      </p>
    </li>
  );
}

function ListItem(props: ListItemProps) {
  const { title, value } = props;
  return (
    <li className="flex px-4 lg:px-[28px] border border-gray-100 justify-between h-6 lg:h-11 items-center">
      <p className="font-light text-xs sm:text-base">{title}</p>
      <p className="font-medium text-xs sm:text-base capitalize">{value}</p>
    </li>
  );
}

function PackageItem(props: PackageItemProps) {
  const { newOrder, pageSetup } = useContext(OneOffOrderContext);
  const [open, setOpen] = useState(false);
  const { handleSelect, plan, price } = props;

  const handleClick = () => {
    if (pageSetup.length > 1) {
      setOpen(true);
      return;
    }
    handleSelect();
  };
  function handleContinue() {
    handleSelect();
    setOpen(false);
  }
  return (
    <>
      {open && (
        <ConfirmationModal
          onCancel={() => setOpen(false)}
          onContinue={handleContinue}
          title={<p className="font-bold">Change of Package</p>}
          description={
            <p>
              All corresponding cost <br /> will be applied
            </p>
          }
        />
      )}
      <li
        onClick={handleClick}
        className={`text-center cursor-pointer text-xl border-b-[5px] transition-all ${
          newOrder.designPackage.toLowerCase() == plan.value.toLowerCase()
            ? "border-primary text-black"
            : "border-[#A8A8A8] text-[#A8A8A8]"
        } py-1 bg-setapat-gray`}
        key={`design_packages-${plan.value}-1`}
      >
        <p className="text-lg leading-6 sm:text-xl font-black">₦{price}</p>
        <p className="text-xs leading-3 sm:text-sm font-normal uppercase">
          {plan.label}
        </p>
      </li>
    </>
  );
}

function Header() {
  const { handleSelectPackage, newOrder } = useContext(OneOffOrderContext);

  const getPlanItem = (plan: DesignPlanData) => {
    const currentPlan = designPlans[plan.value];
    const price = currentPlan.price[newOrder.class].toLocaleString(undefined);
    return (
      <PackageItem
        price={price}
        plan={plan}
        handleSelect={handleSelectPackage(plan.value)}
      />
    );
  };

  return (
    <ul className="grid grid-cols-3 gap-[1px] sm:gap-3">
      {designPlansData.map(getPlanItem)}
    </ul>
  );
}

export default function SelectDesignPlan() {
  const { newOrder, handleSetQuickDelivery, packageDetails } =
    useContext(OneOffOrderContext);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const currentPackage = newOrder.designPackage;
  const quickDeliveryPrice =
    designPlans[currentPackage].price[newOrder.class] * 0.25;

  const isQuickDeliveryDisabled = useMemo(() => {
    const nowWAT = DateTime.now().setZone("Africa/Lagos");
    const hour = nowWAT.hour;
    // Disabled from 10 PM (22) to 4 AM (4)
    return hour >= 22 || hour < 4;
  }, []);

  return (
    <div>
      <Header />
      <ul className="mt-1 sm:mt-4 mb-2 sm:mb-4 text-sm sm:text-base text-[#333333]">
        <ListItem title="Revisions" value={packageDetails.revisions} />
        <ListItem title="Print-Ready" value={packageDetails.printReady} />
        <ListItem title="Format" value={packageDetails.format.join(", ")} />
        <ListItem title="Quality" value={packageDetails.quality} />
        <ListItem
          title="Export Resolution"
          value={packageDetails.exportResolution}
        />
        <ListItem
          title="Delivery Time"
          value={
            <p>
              {designPlans[currentPackage].deliveryTime}hrs{" "}
              <span className="lowercase">or</span> less{" "}
            </p>
          }
        />
        <QuickDeliveryCard
          isDisabled={isQuickDeliveryDisabled}
          quickDelivery={newOrder.quickDelivery}
          quickDeliveryPrice={quickDeliveryPrice}
          handleSetQuickDelivery={handleSetQuickDelivery}
          onDisabledClick={() => setIsPopupOpen(true)}
        />
      </ul>
      <ContinueButton />

      <InfoPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        title="Quick Delivery Time"
        description={
          <p>
            Quick Delivery is inactive between the hours of <br />
            <b className="font-black">10:00pm-4:00am.</b>
          </p>
        }
      />
    </div>
  );
}
