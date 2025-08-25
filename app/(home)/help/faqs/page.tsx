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
					<ul className="py-3">
						<li className="">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 1</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I order a design?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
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

						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 2</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I set up my design page?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									On the order page, click the “Page Setup” button directly
									under the “Select Design Type” button and adjust the paper
									size, dimension and unit to fit your requirement.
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

						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 3</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I select multiple design types in one order?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									On the order page, click the “Page Setup” button directly
									under the “Select Design Type” button, then on the page setup,
									use the “plus” icon in the “Number of Page” session to add
									more design types/pages.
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

						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 5</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What is ‘One-Off Plan”?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									This is a plan for short term design items, allowing users to
									make quick single or multi page orders.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 6</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What is a &quot;Customized Plan&quot;?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									This is a plan for project based design items, allowing users
									to make bulk orders, and negotiate rates.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 7</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What are design packages?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									Our tiered offering (Basic, Standard, Premium) for our design
									classes, each with different pricing and deliverables;
									Revisions, Print-Ready, Format, Quality, Export Resolution,
									Delivery Time and Samples.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 8</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Where do I find samples of design packages?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									Samples are found on the “Order Page” below the rate card, or
									by scrolling downwards which changes as you choose between
									packages.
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

						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 9</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What formats will I get my orders?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									While PDF (Print-Ready) is available on all packages, the
									Basic package has JPEG, PNG: Standard has JPEG, PNG, AI, and
									Premium has JPEG, PNG, AI, SVG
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

						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 10</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How can I get the print file of my order?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
						<li className="my-8">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 4</p>
								</div>
								<div
									className="border-b max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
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
