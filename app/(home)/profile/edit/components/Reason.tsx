/** @format */

import { SetapatDropDown } from "@/app/(home)/components/shared/SetapatDropDown";
import { Select } from "antd";
interface ReasonProps {
	value: string;
	setValue: (value: string) => void;
	isEditing: boolean;
}
const options = [
	{ value: "", label: "Select Option" },
	{ value: "small-scale-business", label: "Small Scale Business" },
	{ value: "large-scale-business", label: "Large Scale Business" },
	{ value: "medium-scale-business", label: "Medium Scale Business" },
	{ value: "non-profit", label: "Non Profit or Charity" },
	{ value: "designer", label: "Designer" },
	{ value: "SMes", label: "SMEs" },
	{ value: "others", label: "Others" },
];
export default function Reason(props: ReasonProps) {
	return (
		<div className="lg:my-8 mt-[22px] lg:mt-0">
			<p className="lg:text-lg text-[14px] lg:font-semibold pl-[14px] font-medium mb-[3px] lg:mb-0 lg:my-3">
				What are you using Setapat for?
			</p>
			{/* <Select
				disabled={!props.isEditing}
				style={{ width: "100%" }}
				value={props.value}
				options={options}
				onSelect={props.setValue}
			/> */}
			<SetapatDropDown
				options={options}
				value={props.value}
				onSelect={props.setValue}
			/>
		</div>
	);
}
