/** @format */

"use client";
import useDesignSamples from "../order-details/hooks/useDesignSamples";
import { useContext } from "react";
import { OneOffOrderContext } from "@/app/contexts/one-off-order/OneOffOrderContext";
import DesignSample from "@/app/(home)/components/DesignSample";
import { DesignSamplesLoader } from "@/app/(home)/components/loaders/DesignCollectionLoader";

export default function DesignSamples() {
	const { newOrder } = useContext(OneOffOrderContext);
	const { designSamples, loading } = useDesignSamples();
	const samples = designSamples[newOrder.designPackage];

	if (loading) {
		return <DesignSamplesLoader designPackage={newOrder.designPackage} />;
	}

	return (
		<section className="mt-[45px] lg:mt-5 mb-32">
			<h3 className="text-base lg:text-[32px] capitalize lg:font-bold my-2">
				{newOrder.designPackage} Design Samples
			</h3>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-4 gap-y-5">
				{samples.map((design) => (
					<DesignSample key={design.id} {...design} />
				))}
			</div>
		</section>
	);
}
