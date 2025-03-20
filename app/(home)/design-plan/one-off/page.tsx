/** @format */

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import DesignContent from "./components/DesignContent";

export default async function OneOffPlan() {
	return (
		<section className="">
			<div className="pr-[14px] lg:pr-0">
				<BackHeader2 title="One - Off PLAN" />
			</div>
			<div className="px-4">
				<DesignContent />
			</div>
		</section>
	);
}
