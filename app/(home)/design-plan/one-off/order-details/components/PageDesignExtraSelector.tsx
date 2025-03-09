/** @format */

import ChevronDown from "@/app/icons/chevron-down";
import SelectPageResizeModal, {
	PageResizePreviewModal,
} from "./SelectPageResizeModal";
import { useState } from "react";
import ChevronLeft from "@/app/icons/chevron-left";

interface Data {
	[key: string]: any;
}

interface Props {
	disabled?: boolean;
	handleSelect: (extra: Data) => void;
}

export default function PageDesignExtraSelector(props: Props) {
	const [open, setOpen] = useState(false);
	const [previewModalOpen, setPreviewModalOpen] = useState(false);
	const { disabled, handleSelect } = props;

	const openModal = () => setOpen(true);
	const closeModal = () => setOpen(false);

	const openPreviewModal = () => setPreviewModalOpen(true);
	const closePreviewModal = () => setPreviewModalOpen(false);

	const toggleDropdown = () => {
		if (disabled) return;
		openModal();
	};

	const selectDesignExtraOption = (extra: Data) => {
		handleSelect(extra);
		closeModal();
		openPreviewModal();
	};

	return (
		<>
			{open && (
				<SelectPageResizeModal
					handleSelect={selectDesignExtraOption}
					closeModal={closeModal}
				/>
			)}
			{previewModalOpen && (
				<PageResizePreviewModal
					handleSelect={selectDesignExtraOption}
					closeModal={closePreviewModal}
				/>
			)}
			<div className={`relative`}>
				<header
					onClick={toggleDropdown}
					className={`gap-2 rounded-lg flex text-sm sm:text-base items-center justify-between border ${
						disabled
							? "border-[#A8A8A8] cursor-not-allowed"
							: "sm:hover:bg-[#E3E3E3] border-[#333333] cursor-pointer"
					} w-full h-[36px] lg:h-[51px] px-4 lg:px-[14px]`}>
					<div className="flex-1 sm:font-bold">
						<p
							className={`lg:text-[18px] text-[14px] leading-6 ${
								disabled ? "text-[#A8A8A8]" : "text-black"
							} `}>
							Select Page to Resize
						</p>
					</div>
					<button disabled={disabled} className="rotate-0 lg:pr-[8px]">
						<ChevronLeft
							height={"11.11px"}
							width={"18px"}
							className="lg:hidden"
							fillColor={disabled ? "#A8A8A8" : ""}
						/>
						<ChevronLeft
							className="hidden lg:inline-block"
							fillColor={disabled ? "#A8A8A8" : ""}
						/>
					</button>
				</header>
			</div>
		</>
	);
}
