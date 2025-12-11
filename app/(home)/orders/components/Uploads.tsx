/** @format */

"use client";
import { useContext } from "react";
import ViewPageSetup from "../[order_id]/components/ViewPageSetup";
import ViewUploads from "../[order_id]/components/ViewUploads";
import { OrderDetailData } from "@/lib/interfaces";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import DesignSubmissions from "@/app/(home)/orders/[order_id]/components/completed/DesignSubmissions";

interface UploadsContainerProps {
	openUploads: () => void;
}

export default function UploadContainer(props: UploadsContainerProps) {
	const {
		order: orderDetail,
		orderEditTotal,
		amount,
	} = useContext(OrderDetailContext);
	const order = orderDetail as OrderDetailData;
	const designAssets = {
		images: order.design_assets,
		preferences: order.design_preferences,
		designSamples: order.design_samples,
	};

	return (
		<div className="relative lg:max-w-[574px]">
			<DesignSubmissions submission={order.submissions} />
			<div className="hidden mx-auto w-[100%] lg:block">
				<div className="h-[1px] bg-[#A8A8A8] my-2" />
				<ViewPageSetup />
				<ViewUploads
					openModal={props.openUploads}
					designAssets={designAssets}
				/>
				<div className="mt-[7px] sm:mt-4 lg:my-4 px-[14px] bg-[#E3E3E3] h-6 sm:h-11 flex items-center justify-between">
					<p className="uppercase font-normal text-[10px] lg:text-lg text-[#333333]">
						total Cost
					</p>
					<p className="text-xs font-bold uppercase sm:text-lg">
						₦{(amount + orderEditTotal).toLocaleString()}
					</p>
				</div>
			</div>
		</div>
	);
}
