/** @format */
import DesignCollections from "./components/DesignCollections";
import SelectDesignPlan from "./components/SelectDesignPlan";
import TopDesigns from "./components/TopDesigns";
import Testimonial from "./components/Testimonials";
import Sponsors from "./components/Sponsor";
import Searchbar from "./components/Searchbar";
import Designs from "@/services/Designs";
import { Suspense } from "react";
import DesignCollectionLoader from "./components/loaders/DesignCollectionLoader";
import BottomBar from "./BottomBar";
import { CustomAlert } from "../setapat-components/Alert";


export default async function Home() {
	const res = await Designs.getDesignSamples();
	console.log(res)
	if (res?.status === "success" && res.data && res.data.designSamples) {
		const designCollection = res.data.designSamples.filter(
			(design: any) => design.category === "design-collection",
		);
		const topDesign = res.data.designSamples.filter(
			(design: any) => design.category === "top-designs",
		);

		return (
			<>
				<section className="text-[#333333] lg:px-4">
					<div className="px-[17px]">
						<Searchbar />
						<SelectDesignPlan />
					</div>

					<div className="">
						<Suspense
							fallback={<DesignCollectionLoader title="Design Collection" />}>
							<DesignCollections collections={designCollection} />
						</Suspense>
					</div>

					<div className="my-2 px-[17px] hidden sm:block">
						<div className="border-b border-gray-300" />
					</div>
					<Suspense fallback={<DesignCollectionLoader title="Top Designs" />}>
						<TopDesigns dataList={topDesign} />
					</Suspense>

					<div className="px-[17px] lg:px-0">
						<div className="border-b border-gray-300" />
						<Testimonial />
						<div className="border-b border-gray-300" />
						<div className="lg:mt-[56px] mt-37px">
							<Sponsors />
						</div>
						<br />
						<br />
						<br className="hidden md:block" />
						<br className="hidden md:block" />
						<br className="hidden md:block" />

						<BottomBar currentTab="home" />
					</div>
				</section>
			</>
		);
	}
	return (
		<section className="">
			<Searchbar />
			<SelectDesignPlan />
			<hr />
			<DesignCollectionLoader title="Design Collection" />
			<div className="my-4 hidden sm:block">
				<hr />
			</div>
			<DesignCollectionLoader title="Top Designs" />
			<hr />
			<Testimonial />
			<hr />
			<Sponsors />
			<br />
			<br />
			<br />
			<hr />
			<BottomBar currentTab="home" />
		</section>
	);
}
