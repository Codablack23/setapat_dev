/** @format */
import CustomModal from "@/app/(home)/components/shared/Modal";
import SelectPageResizeModal, {
	PageResizePreviewModal,
} from "./SelectPageResizeModal";
import { useContext, useState } from "react";
import ChevronLeft from "@/app/icons/chevron-left";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import AdjustDesignExtra from "./AdjustDesignExtra";
import { v4 } from "uuid";

interface Data {
	[key: string]: any;
}

interface Props {
	disabled?: boolean;
}

export default function PageDesignExtraSelector(props: Props) {
	const [designExtraSteps,setDesignExtraSteps] = useState(0)

	const {
		designExtras,
		updateDesignExtras,
	} = useContext(OrderDetailsContext);

	const [currentDesignExtra, setCurrentDesignExtra] = useState<Data | null>(null);
	const { disabled } = props;

	const handleSelect = (extraDetails: Data) => {
		const unit = extraDetails.defaultUnit
		const id = designExtras.length + 1
		setCurrentDesignExtra({ ...extraDetails, id, unit })
	}

	const applyChanges = () => {

		if(!currentDesignExtra) {
			return;
		}

		const unit = currentDesignExtra?.defaultUnit
		const id = designExtras.length + 1
		updateDesignExtras([...designExtras, { ...currentDesignExtra, id, unit }])
	}

	const toggleDropdown = () => {
		if (disabled) return;
		setDesignExtraSteps(prev=>prev + 1);
	};

	const selectDesignExtraOption = (extra: Data) => {
		handleSelect(extra);
		setDesignExtraSteps(prev=>prev + 1);
	};

	const forms = [
		<div className={`relative`} key={v4()}>
				<header
					onClick={toggleDropdown}
					className={`gap-2 rounded-lg flex text-sm sm:text-base items-center justify-between border ${disabled
							? "border-[#A8A8A8] cursor-not-allowed"
							: "sm:hover:bg-[#E3E3E3] border-[#333333] cursor-pointer"
						} w-full h-[36px] lg:h-[51px] px-4 lg:px-[14px]`}>
					<div className="flex-1 sm:font-bold">
						<p
							className={`lg:text-[18px] text-[14px] leading-6 ${disabled ? "text-[#A8A8A8]" : "text-black"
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
			</div>,
			<SelectPageResizeModal
			    key={v4()}
				handleSelect={selectDesignExtraOption}
				closeModal={() => {
					setDesignExtraSteps(prev=>prev - 1)
				}}
			/>,
			<CustomModal
				key={v4()}
				title={<p className="lg:p-0 lg:m-0">RESIZE PAGE SETUP</p>}
				isOpen={true}
				theme="light"
				closeModal={() => {}}>
				{currentDesignExtra && (
					<AdjustDesignExtra
						designExtra={currentDesignExtra}
						updateDesignExtra={setCurrentDesignExtra}
						closeModal={() => {
							setDesignExtraSteps(prev=>prev - 1)
						}}
					/>
				)}
			</CustomModal>,
			<PageResizePreviewModal
			key={v4()}
			applyChanges={applyChanges}
			handleSelect={selectDesignExtraOption}
			closeModal={() => {
				setDesignExtraSteps(prev=>prev - 1)
			}}
		/>,
	]

	return (
		<>
		  {forms[designExtraSteps]}
		</>
	);
}
