/** @format */

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import { Image } from "antd";
import OneOffSteps from "./components/OneOffSteps";
import SkipContainer from "./components/SkipContainer";
import BannerImageContainer from "./components/BannerImageContainer";

export default function Page() {
	return (
		<div className="min-h-screen">
			<header className="px-4 sm:max-w-[600px] md:max-w-[1126px] mx-auto">
				<BackHeader2 title="one - off plan" />
			</header>

			<div className="mx-auto mt-8 md:max-w-4xl">
				<div className="mb-4 text-center">
					<p className="text-xl font-normal leading-5 sm:text-2xl md:text-4xl">
						Welcome to <br className="sm:hidden" />{" "}
						<span className="font-black ">One-Off Plan</span>
					</p>
					<p className="text-sm leading-[15px] mt-[18px] sm:text-base md:text-4xl max-w-[200px] mx-auto md:max-w-[100%] sm:font-light sm:leading-[1.0] sm:mt-2">
						Let&apos;s help you get started with <br className="md:hidden" /> steps <br className="hidden md:block"/> on how to use this plan
					</p>
				</div>

				<div className="gap-4 mx-auto lg:grid md:grid-cols-2">
					<div className="">
						<BannerImageContainer />
					</div>
					<div className="md:mt-8">
						<OneOffSteps />
						<SkipContainer />
					</div>
				</div>
			</div>
		</div>
	);
}
