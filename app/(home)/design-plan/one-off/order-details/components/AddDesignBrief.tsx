/** @format */

"use client";

import { useContext, useEffect, useState } from "react";
import DesignBriefForm from "./DesignBriefForm";
import DesignAssetPicker from "./DesignAssetsPicker";
import DesignExtraSelector from "./DesignExtraSelector";
import DesignOrderSummary from "./DesignOrderSummary";
import ContinueButton from "./ContinueButton";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import SetapatLoader from "@/app/setapat-components/SetapatLoader";
import SelectDesignExtra from "./SelectDesignExtra";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import StepHeader from "../[oid]/StepHeader";
import { scrollToTopInstantly } from "@/utils/helpers";
import { useAlert } from "@/app/contexts/Alert";
import { useCopyAlert } from "@/app/contexts/CopyAlert";

export default function AddDesignBrief() {
	const [extraSelectorShown, setExtraselectorShown] = useState(false);
	const { designBrief, submitting, pageSetup, briefAttachment } =
		useContext(OrderDetailsContext);
	const openExtraSelector = () => setExtraselectorShown(true);
	const closeExtraSelector = () => setExtraselectorShown(false);
	const { openCopyAlert } = useCopyAlert();
	const { openAlert } = useAlert();

	useEffect(() => {
		if (extraSelectorShown) {
			// Let the DOM paint first
			setTimeout(() => {
				scrollToTopInstantly();
			}, 0);
		}
	}, [extraSelectorShown]);

	const isValid = designBrief.trim().length > 3 || briefAttachment.length > 0;
	// if (!isValid) {
	// 	openCopyAlert();
	// }

	if (extraSelectorShown) {
		return <SelectDesignExtra closeSelection={closeExtraSelector} />;
	}

	return (
		<section className="max-w-[600px] lg:max-w-[1126px] mx-auto px-4 ">
			<BackHeader2 title="One - Off Plan" />
			<StepHeader />
			{submitting && <SetapatLoader />}
			<div className="grid my-2 lg:grid-cols-8 sm:my-8">
				{/* ===>===>===> DESIGN BRIEF DETAILS ===>===>===> */}
				<div className="w-full lg:col-span-4">
					<DesignBriefForm />
					<PageSetupDetailCard
						width={pageSetup[0].width.toString()}
						height={pageSetup[0].height.toString()}
						paperType={pageSetup[0].design_type.toString()}
						orientation={
							pageSetup[0].width > pageSetup[0].height
								? "landscape"
								: "portrait"
						}
						unit={"px"}
						pages={pageSetup[0].page_number.toString()}
					/>
					<DesignAssetPicker />
					<div className="lg:hidden">
						<ContinueButton  isValid={isValid} />
					</div>
					<DesignExtraSelector openExtraSelector={openExtraSelector} />
				</div>

				<div></div>

				{/* ===>===>ORDER SUMMARY ON DESIGN BRIEF ===>===> */}
				<div className="hidden my-20 lg:col-span-3 sm:block md:my-1">
					<DesignOrderSummary />
				</div>
			</div>
		</section>
	);
}
