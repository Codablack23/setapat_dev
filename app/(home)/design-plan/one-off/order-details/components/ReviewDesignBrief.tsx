/** @format */

"use client";
import { useContext, useState } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import DesignAssetPicker from "./DesignAssetsPicker";
import ConfidentialButton from "./ConfidentialButton";
import { DesignReviewContinueBtn } from "./ContinueButton";
import PageSetupDetails from "./PageSetupDetails";
import DesignBriefForm from "./DesignBriefForm";
import OrderSummary from "./OrderSummary";
import { PageSetupDetailCard } from "@/app/(home)/components/PageSetupDetailCard";
import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import StepHeader from "../[oid]/StepHeader";
import { UnitsType } from "@/app/constants";

export default function ReviewDesignBrief() {
	const { setConfidential, confidential, pageSetup } =
		useContext(OrderDetailsContext);
	const [promptshown, setPromptShown] = useState(false);

	return (
		<section className="mx-auto sm:max-w-[600px] md:max-w-[1126px] px-4">
			<BackHeader2 title="One - Off PLan" />
			<StepHeader />
			<div className="grid my-2 lg:grid-cols-8 sm:my-8">
				<div className="lg:col-span-4">
					<DesignBriefForm readOnly />
					<PageSetupDetailCard
						width={pageSetup[0].width.toString()}
						height={pageSetup[0].height.toString()}
						paperType={pageSetup[0].height.toString()}
						orientation={
							pageSetup[0].width > pageSetup[0].height
								? "landscape"
								: "portrait"
						}
						unit={pageSetup[0].unit.toLowerCase() as UnitsType}
						pages={"1"}
					/>
					<div className="my-3">
						<DesignAssetPicker readonly />
					</div>
				</div>

				<div></div>

				<div className="my-2 lg:col-span-3 md:my-1">
					<div className="">
						<OrderSummary />
						<ConfidentialButton
							confidential={confidential}
							setConfidential={setConfidential}
							promptShown={promptshown}
							togglePrompt={() => setPromptShown((prev) => !prev)}
						/>
						<DesignReviewContinueBtn />
					</div>
				</div>
			</div>
		</section>
	);
}
