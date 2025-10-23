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
import CustomButton from "./components/CustomButton";

export const revalidate = 60;

export default async function Home() {
	const res = await Designs.getDesignSamples();

	if (res?.status === "success" && res.data && res.data.designSamples) {
		const designCollection = res.data.designSamples
			.filter((design: any) => design.category === "design-collection")
			.sort((a: any, b: any) => a.order - b.order);
		const topDesign = res.data.designSamples
			.filter((design: any) => design.category === "top-designs")
			.sort((a: any, b: any) => a.order - b.order);

		console.log({ designCollection, topDesign });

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
						<div className="hidden lg:block pr-[30px] max-w-[1126px] mx-auto">
							<div className="border-b border-gray-300" />
						</div>
					</div>

					<Suspense fallback={<DesignCollectionLoader title="Top Designs" />}>
						<TopDesigns dataList={topDesign} />
					</Suspense>

					<div className="px-[17px] lg:px-0">
						<div className="mb-2 lg:block lg:pr-[30px] max-w-full lg:max-w-[1126px] mx-auto">
							<div className="border-b border-gray-300" />
						</div>

						<div className="bg-red-400 lg:max-w-[539px] w-full lg:mx-auto lg:flex lg:items-center lg:justify-center">
							<CustomButton
								href="https://wa.me/message/L42RAH5BAFGJA1"
								newTab={true}
								className="w-full ">
								Print Here
							</CustomButton>
						</div>

						<div className="my-2 lg:pt-4  lg:block lg:pr-[30px] max-w-full lg:max-w-[1126px] mx-auto">
							<div className="border-b border-gray-300" />
						</div>
						<Testimonial />
						<div className="my-2 hidden lg:block pr-[30px] max-w-[1126px] mx-auto">
							<div className="border-b border-gray-300" />
						</div>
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
		<section className="px-[17px]">
			<Searchbar />
			<SelectDesignPlan />
			<hr />
			<DesignCollectionLoader title="Design Collection" />
			<div className="hidden my-4 sm:block">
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
