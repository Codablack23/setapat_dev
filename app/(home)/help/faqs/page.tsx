/** @format */

"use client";
import Link from "next/link";
// import Header from "../components/header";
import FaqIcon from "@/app/icons/faq";
import { BackHeader2 } from "../../components/shared/BackHeader";
import Image from "next/image";

const helpLinks = [
	{
		id: 1,
		href: "/help/faqs",
		title: "FAQs",
		icon: (
			<div className="h-[24px] w-[24px]">
				<FaqIcon />
			</div>
		),
	},
];

export default function Page() {
	return (
		<section className="min-h-screen max-w-[1126px] mx-auto">
			<header className="px-4">
				<BackHeader2
					title={
						<p className="uppercase">
							FAQ<span className="lowercase">s</span>
						</p>
					}
				/>
			</header>
			<div className="sm:my-8 max-w-[615px] md:mx-auto">
				<div>
					<header className="px-[14px] h-14 sm:h-[79px] mx-4 md:mx-auto my-2 flex gap-[7px] lg:gap-[14px] items-center bg-gray-200">
						<p className="">
							<FaqIcon />
						</p>

						<p className="text-sm md:text-[18px] font-bold">
							Frequently Asked Questions
						</p>
					</header>
					<ul className="  py-3">
						<li className="">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 1</p>
								</div>
								<div
									className="border-b max-w-[170px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I order a design?{" "}
								</h3>
								<p className="text-[13px] leading-5 md:text-[18px] font-light">
									Firstly, from the homepage, click on the search bar, and
									select a design type from the drop down, setup page, input
									design brief, make payment, and view order to track order
									progress in the order summary page. Secondly, click on the
									one-off plan and follow through to the order page.
								</p>
							</div>
							<div className="pt-[14px] lg:mx-auto lg:w-[80%]">
								<button className="bg-primary hover:shadow-md border border-primary hover:border-setapat-black hover:bg-white rounded-md text-center font-normal h-12 lg:h-[51px] w-full text-base lg:text-[18px] flex items-center justify-center gap-3">
									Watch Now{" "}
									<span>
										{" "}
										<Image
											src={"/youtube.svg"}
											alt="youtube icon"
											width={24}
											height={24}
										/>{" "}
									</span>
								</button>
							</div>
						</li>
					</ul>
				</div>
			</div>
		</section>
	);
}
