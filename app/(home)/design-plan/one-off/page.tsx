/** @format */

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import DesignContent from "./components/DesignContent";

export default async function OneOffPlan() {
	return (
		<section className="">
			<div className="mx-auto sm:max-w-[600px] lg:max-w-[1126px] px-4">
				<BackHeader2 title="One - Off PLAN" />
			</div>
			<div className="mx-auto sm:max-w-[600px] lg:max-w-[1126px] px-4">
				<DesignContent />
			</div>
		</section>
	);
}
