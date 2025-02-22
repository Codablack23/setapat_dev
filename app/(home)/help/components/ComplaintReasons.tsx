/** @format */

import {
	SetapatOption,
	SetapatDropDown,
} from "@/app/(home)/components/shared/SetapatDropDown";

const options: SetapatOption[] = [
	{ value: "", label: "Select Category" },
	{ value: "design-order", label: "Design order" },
	{ value: "design-billing", label: "Design billing" },
	{ value: "refunds", label: "Refunds" },
	{ value: "customer-service", label: "Customer service" },
	{ value: "i-have-a-sugestion", label: "I have a sugestion" },
	{
		value: "i-can't-log-into-my-account",
		label: "I can't log into my account",
	},
	{ value: "i-can't-download-files", label: "I can't download files" },
	{
		value: "i-want-to-delete-my-account-and-data",
		label: "I want to delete my account and data",
	},
	{ value: "others", label: "Others" },
];

interface ComplaintReasonProps {
	value: string;
	onSelect: (value: string) => void;
}

export default function ComplaintReason(props: ComplaintReasonProps) {
	return (
		<div className="mt-[7px] lg:pt-[18px] lg:pb-[93] mb-[18px]">
			<SetapatDropDown
				value={props.value}
				onSelect={props.onSelect}
				options={options}
			/>
		</div>
	);
}
