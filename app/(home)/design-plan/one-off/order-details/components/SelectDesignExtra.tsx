/** @format */

import { v4 } from "uuid";
import AdjustDesignExtra from "./AdjustDesignExtra";
import SelectPageResizeModal from "./SelectPageResizeModal";
import { useState, useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { Data, Orientation } from "../../interfaces";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import CircleCloseIcon from "@/app/icons/close-circle";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import ConfirmationModal from "../../components/PackageModal";
import { generateFullUnit } from "@/utils/helpers";
import { ResizeExtra, ResizeExtraItem, UnitsType } from "@/lib/interfaces";
import { UnitType } from "dayjs";

interface SelectDesignExtraProps {
	closeSelection: () => void;
}

interface ResizeOptionCardProps {
	extra: ResizeExtraItem;
	resizeIndex: number;
	handleDeleteExtra: () => void;
}

export function ResizeOptionCard({
	extra,
	handleDeleteExtra,
	resizeIndex,
}: ResizeOptionCardProps) {
	const [openConfirmation, setOpenConfirmation] = useState(false);

	return (
		<>
			{openConfirmation && (
				<ConfirmationModal
					onCancel={() => {
						setOpenConfirmation(false);
					}}
					onContinue={handleDeleteExtra}
					title="Delete Resize Option"
					description="Are you sure you want to remove this resize extra"
				/>
			)}
			<div>
				<li
					className={`flex items-center text-sm sm:text-base bg-[#E3E3E3] pl-[15px] pr-[12px] lg:px-[14px] lg:py-[10px] justify-between font-medium h-[24px] lg:h-[44px] ${"border-y sm:border border-gray-200"}`}>
					<div className="flex items-center gap-1 ">
						<p className="text-xs lg:text-lg font-medium">
							Resize {resizeIndex}
						</p>
						<p className="text-[10px] font-light lg:text-base">
							{" "}
							- {extra.design_type}
							<span>
								({extra.width}x{extra.height}
								{generateFullUnit(extra.unit)})
							</span>
						</p>
					</div>
					<div className="flex items-center gap-[14px]">
						<p className="text-xs font-black lg:text-lg">₦{extra.price}</p>
						<button onClick={() => setOpenConfirmation(true)}>
							<CircleCloseIcon
								className="hidden cursor-pointer lg:block"
								width={26}
								height={26}
							/>
							<CircleCloseIcon
								className="cursor-pointer lg:hidden"
								width={20}
								height={20}
							/>
						</button>
					</div>
				</li>
				<PageSetupDetailCard
					width={extra.width}
					height={extra.height}
					paperType={extra.design_type}
					orientation={extra.width > extra.height ? "portrait" : "landscape"}
					unit={extra.unit as UnitsType}
					pages={extra.page}
				/>
			</div>
		</>
	);
}

export default function SelectDesignExtra(props: SelectDesignExtraProps) {
	const [resizeFormShown, setResizeFormShown] = useState(false);

	const { designExtras, updateDesignExtras } = useContext(OrderDetailsContext);

	const [resizeExtras, setResizeExtras] =
		useState<ResizeExtraItem[]>(designExtras);
	const [currentDesignExtra, setCurrentDesignExtra] =
		useState<ResizeExtraItem | null>(null);

	const handleSelect = (extraDetails: ResizeExtraItem) => {
		const id = v4();
		setCurrentDesignExtra({ ...extraDetails, id });
		window.scrollTo(0, 0);
		setResizeExtras((prev) => [...prev, { ...extraDetails, id }]);
		setResizeFormShown(true);
	};

	const handleDeleteExtra = (id: string) => {
		setResizeExtras((prev) => prev.filter((item) => item.id !== id));
		window.scrollTo(0, 0);
	};

	const applyChanges = () => {
		updateDesignExtras(resizeExtras);
		props.closeSelection();
	};

	const handleUpdateCurrentDesignExtra = (designExtra: ResizeExtraItem) => {
		setCurrentDesignExtra(designExtra);

		console.log({ designExtra });

		setResizeExtras((prev) => {
			return prev.map((item) => {
				if (item.id === designExtra.id) {
					return {
						...item,
						...designExtra,
						price: 1000,
					};
				}
				return item;
			});
		});
	};

	const selectDesignExtraOption = (extra: ResizeExtraItem) => {
		handleSelect(extra);
		setResizeFormShown(true);
	};

	if (resizeFormShown && currentDesignExtra) {
		return (
			<section className="max-w-[1126px] mx-auto px-4">
				<BackHeader2
					action={() => setResizeFormShown(false)}
					title="RESIZE PAGE SETUP"
				/>
				<AdjustDesignExtra
					key={v4()}
					designExtra={currentDesignExtra}
					updateDesignExtra={handleUpdateCurrentDesignExtra}
					closeModal={() => setResizeFormShown(false)}
					next={() => setResizeFormShown(false)}
				/>
			</section>
		);
	}

	return (
		<>
			<section className="max-w-[1126px] mx-auto px-4">
				<header>
					<BackHeader2
						action={props.closeSelection}
						title="RESIZE PAGE SETUP"
					/>
				</header>
				<div className="max-w-[616px] mx-auto">
					<SelectPageResizeModal
						key={v4()}
						handleSelect={selectDesignExtraOption}
						closeModal={props.closeSelection}
						resizeExtras={resizeExtras}
						handleDeleteExtra={handleDeleteExtra}
					/>
					{resizeExtras.length > 0 && (
						<div onClick={applyChanges} className="w-full pt-[14px]">
							<button className="w-full h-[44px] lg:h-[51px] bg-[#333333] text-[#ffff] text-[16px] lg:text-[20px] font-[400] rounded-[7px]">
								Apply
							</button>
						</div>
					)}
				</div>
			</section>
		</>
	);
}
