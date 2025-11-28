/** @format */

import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";
import { Select } from "antd";
interface ReasonProps {
	value: string;
	setValue: (value: string) => void;
	isEditing: boolean;
}
const options = [
	{ value: "SMEs", label: "SMEs" },
	{ value: "Large Company ", label: "Large Company " },
	{ value: "Startup", label: "Startup" },
	{ value: "Designer", label: "Designer" },
	{ value: "Personal", label: "Personal" },
	{ value: "Non - Profit or Charity", label: "Non - Profit or Charity" },
	{ value: "others", label: "Others" },
];
export default function Reason(props: ReasonProps) {
	return (
		<div className="lg:my-8 mt-[22px] lg:mt-0">
			<p className="lg:text-lg text-[14px] lg:font-medium pl-[14px] font-medium mb-[3px] lg:mb-0 lg:my-3">
				What are you using Setapat for?
			</p>
			<SetapatDropDown
				className="pl-3 pr-2"
				readonly={!props.isEditing}
				options={options}
				value={props.value}
				onSelect={props.setValue}
			/>
		</div>
	);
}
