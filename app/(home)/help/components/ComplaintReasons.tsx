/** @format */

import {
	SetapatOption,
	SetapatDropDown,
} from "@/app/(home)/components/shared/SetapatDropDown";

import { FeedBackCategory } from "@/services/User";

const options: SetapatOption[] = [
	{ value: "", label: "Select Category" },
	{ value: FeedBackCategory.DESIGN_ORDER, label: "Design order" },
	{ value: FeedBackCategory.DESIGN_BILLING, label: "Design billing" },
	{ value: FeedBackCategory.REFUNDS, label: "Refunds" },
	{ value: FeedBackCategory.CUSTOMER_SERVICE, label: "Customer service" },
	{ value: FeedBackCategory.I_HAVE_A_SUGGESTION, label: "I have a sugestion" },
	{
		value: FeedBackCategory.CANT_LOG_INTO_ACCOUNT,
		label: "I can't log into my account",
	},
	{ value: FeedBackCategory.CANT_DOWNLOAD_FILES, label: "I can't download files" },
	{
		value: FeedBackCategory.DELETE_ACCOUNT_AND_DATA,
		label: "I want to delete my account and data",
	},
	{ value: FeedBackCategory.OTHERS, label: "Others" },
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
