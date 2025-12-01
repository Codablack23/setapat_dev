/** @format */
import Designs, { DesignSampleData } from "@/services/Designs";
import SamplePageContainer from "./[sample_id]/components/SamplePageContainer";
import { Suspense } from "react";
import { SampleLoader } from "./[sample_id]/components/SampleLoader";
import BottomBar from "../BottomBar";
import { BackHeader2 } from "../components/shared/BackHeader";
import { Image } from "antd";

export default async function Page() {

	const res = await Designs.getDesignSamples();

	const [collectionsRes, designSamples, topDesigns] = await Promise.all([
		Designs.getDesignSamples({ category: "design-collections" }),
		Designs.getDesignSamples({ category: "design-samples" }),
		Designs.getDesignSamples({ category: "top-designs" }),
	  ]);
	  const designCollection = collectionsRes?.data?.samples ?? [];

	return (
		<>
			<main className="max-w-[1126px] mx-auto px-4">
				<BackHeader2 title={"DESIGN SAMPLES"} />
				<Suspense fallback={<SampleLoader />}>
					<p className="my-8">Design Collection</p>
					<div className="grid grid-cols-4 gap-4">
						{designCollection.map((sample) => {
							return (
								<div key={sample.id} className="p-2 text-center shadow-lg">
									<div className="h-[200px] flex items-center justify-center">
										<Image
											src={sample.url}
											className="max-h-[200px] w-full object-contain"
											alt={sample.url}
										/>
									</div>
									<p>{sample.category}</p>
								</div>
							);
						})}
					</div>
					<p className="my-8">Top Designs</p>
					<div className="grid grid-cols-4 gap-4">
						{/* {topDesigns.map((sample: DesignSampleData) => {
							return (
								<div key={sample.id} className="p-2 text-center shadow-lg">
									<div className="h-[200px] flex items-center justify-center">
										<Image
											src={sample.assetURL}
											className="max-h-[200px] w-full object-contain"
											alt={sample.assetURL}
										/>
									</div>
									<p>{sample.category}</p>
								</div>
							);
						})} */}
					</div>
					<p className="my-8">Design Samples</p>
					{/* <div className="grid grid-cols-4 gap-4">
						{designSamples.map((sample: DesignSampleData) => {
							return (
								<div key={sample.id} className="p-2 text-center shadow-lg">
									<div className="h-[200px] flex items-center justify-center">
										<Image
											src={sample.assetURL}
											className="max-h-[200px] w-full object-contain"
											alt={sample.assetURL}
										/>
									</div>
									<p>{sample.category}</p>
								</div>
							);
						})}
					</div> */}
				</Suspense>
			</main>
			<BottomBar />
		</>
	);
}
