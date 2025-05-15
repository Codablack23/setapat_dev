/** @format */

"use client";
import { useContext } from "react";
import { parseJSON } from "@/utils/helpers";
import ViewPageSetup from "../[order_id]/components/ViewPageSetup";
import ViewUploads from "../[order_id]/components/ViewUploads";
import { DesignAssets, OrderDetailData } from "@/lib/interfaces";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import DesignSubmissions from "@/app/(home)/orders/[order_id]/components/completed/DesignSubmissions";

interface UploadsContainerProps {
	openUploads: () => void;
}

export default function UploadContainer(props: UploadsContainerProps) {
	const { order: orderDetail } = useContext(OrderDetailContext);
	const order = orderDetail as OrderDetailData;
	const designAssets = parseJSON<DesignAssets>(order?.designAssets as string, {
		images: [],
		designSamples: [],
		preferences: [],
	});

	return (
		<div className="relative">
			<DesignSubmissions submission={order.order_submissions[order.order_submissions.length - 1]} />
			<div className="hidden lg:block">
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
					<p className="uppercase text-xs sm:text-lg font-bold">
						₦{order.amount.toLocaleString()}
					</p>
				</div>
			</div>
		</div>
	);
}
