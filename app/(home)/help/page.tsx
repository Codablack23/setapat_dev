/** @format */

"use client";
import Link from "next/link";
import Header from "./components/header";
import FaqIcon from "@/app/icons/faq";
import PrivacyIcon from "@/app/icons/privacy policy";
import TermsIcon from "@/app/icons/terms";
import RefundIcon from "@/app/icons/refund";
import FontsIcon from "@/app/icons/fonts&img";
import HelpIcon from "@/app/icons/help";
import CautionIcon from "@/app/icons/caution";
import RightIcon from "@/app/icons/right-icon";
import LinedTitle from "../profile/components/LinedTitle";
import ReportIcon from "@/app/icons/report";
import { BackHeaderWithoutArrow } from "../components/shared/BackHeader";

const helpLinks = [
	{ id: 1, href: "/help/faqs", title: "FAQs", Icon: FaqIcon },
	{
		id: 2,
		href: "/help/privacy-policy",
		title: "Privacy Policy",
		Icon: PrivacyIcon,
	},
	{
		id: 3,
		href: "/help/terms-of-service",
		title: "Terms of Service",
		Icon: TermsIcon,
	},
	{
		id: 4,
		href: "/help/refund-policy",
		title: "Refund Policy",
		Icon: RefundIcon,
	},
	{
		id: 5,
		href: "/help/font-and-image-license",
		title: "Font and Image License",
		Icon: FontsIcon,
	},
	{ id: 6, href: "/help/report", title: "Report An Issue", Icon: ReportIcon },
	{
		id: 7,
		href: "/help/customer-support",
		title: "Customer Support",
		Icon: HelpIcon,
	},
];

export default function Page() {
	return (
		<section className="md:max-w-[1126px] px-4 lg:mx-auto min-h-[80vh]">
			<BackHeaderWithoutArrow title="help" />
			<section className="max-w-[615px] mx-auto">
				<div className="pt-[3px] lg:pt-0">
					<LinedTitle title="Get Help" />
				</div>
				<ul className="">
					{helpLinks.map((link) => (
						<Link key={link.id} href={link.href}>
							<li className="flex px-[14px] sm:px-[14px] gap-[7px] sm:gap-3 h-9 sm:h-[51px] mb-[7px] hover:bg-[#333333] hover:text-white transition-all text-sm md:text-lg items-center bg-gray-100 font-medium lg:font-bold">
								<span className="inline-flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
									<link.Icon
										className="md:hidden"
										height={"24px"}
										width={"24px"}
									/>
									<link.Icon
										className="hidden md:inline"
										height={"36px"}
										width={"36px"}
									/>
								</span>
								<p className="flex items-center font-medium text-xs sm:text-lg">
									{link.title}
								</p>
								<button className="ml-auto flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
									<RightIcon
										className="hidden md:inline"
										height={"36px"}
										width={"36px"}
									/>
									<RightIcon
										className="md:hidden"
										height={"24px"}
										width={"24px"}
									/>
								</button>
							</li>
						</Link>
					))}
				</ul>
			</section>
		</section>
	);
}
