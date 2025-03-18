/** @format */

import { BackHeader2 } from "@/app/(home)/components/shared/BackHeader";
import DesignContent from "./components/DesignContent";

export default async function OneOffPlan() {
	return (
		<section className="">
			<BackHeader2 title="One - Off PLAN" />
			<div className="px-4">
				<DesignContent />
			</div>
		</section>
	);
}
