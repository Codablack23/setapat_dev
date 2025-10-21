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
					<header className="px-[14px] h-14 sm:h-[79px] mx-4 md:mx-auto mb-2 flex gap-[7px] lg:gap-[14px] items-center bg-gray-200">
						<p className="">
							<FaqIcon width={36} height={36} />
						</p>

						<p className="text-sm md:text-[18px] font-bold">
							Frequently Asked Questions
						</p>
					</header>
					<ul className="lg:py-3 py-0">
						<li className="">
							<div className="flex px-4 h-[51px] lg:h-[56px] bg-[#F0F0F0] items-center justify-between">
								<div className="flex-1">
									<p className="font-normal text-sm md:text-lg">Question 1</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I order a design?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Firstly, from the homepage, click on the search bar, and
									select a design type from the drop down, setup page, input
									design brief, make payment, and view order to track order
									progress in the order summary page. Secondly, click on the
									one-off plan and follow through to the order page.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I set up my design page?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									On the order page, click the “Page Setup” button directly
									under the “Select Design Type” button and adjust the paper
									size, dimension and unit to fit your requirement.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I select multiple design types in one order?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									On the order page, click the “Page Setup” button directly
									under the “Select Design Type” button, then on the page setup,
									use the “plus” icon in the “Number of Page” session to add
									more design types/pages.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Why can’t I order other designs outside the design types?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									We only attend to the design types listed on our platform, we
									will add more design types in the future. Also, you can share
									your insights by using the “Report An Issue” option on the
									help page.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What is ‘One-Off Plan”?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									This is a plan for short term design items, allowing users to
									make quick single or multi page orders.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What is a &quot;Customized Plan&quot;?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									This is a plan for project based design items, allowing users
									to make bulk orders, and negotiate rates.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What are design packages?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Our tiered offering (Basic, Standard, Premium) for our design
									classes, each with different pricing and deliverables;
									Revisions, Print-Ready, Format, Quality, Export Resolution,
									Delivery Time and Samples.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Where do I find samples of design packages?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Samples are found on the “Order Page” below the rate card, or
									by scrolling downwards which changes as you choose between
									packages.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What formats will I get my orders?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									While PDF (Print-Ready) is available on all packages, the
									Basic package has JPEG, PNG: Standard has JPEG, PNG, AI, and
									Premium has JPEG, PNG, AI, SVG
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How can I get the print file of my order?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Our print files come in PDF format (Print-Ready) and are
									available on all packages upon order completion. View and
									download for use.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 11</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									When to use “Quick Delivery”?{" "}
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Use Quick Delivery (6hrs or Less) when you want to get an
									order faster than the stated delivery time. Multiple pages
									attract additional 4hrs/page delivery time.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 12</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I submit my design brief?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Select a design type, set up your page, and move to the next
									page, the “Order Details” page and input your brief in the
									text field, alongside any relevant attachment.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 13</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I add and remove an attachment in the text field?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Use the attachment icon in the text field to add files, remove
									the same by clicking on the cancel icon on the attached file.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 14</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I add and remove image, preference or sample uploads?
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									To add, on the Order Details page,
								</p>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									Click on the “Upload Images” button to upload images
								</p>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									Click on the “Upload Preferences” button to upload preferences
								</p>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									Click on the “Select Design Samples” button to upload samples
								</p>

								<div className="pt-3">
									<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
										To remove, on the Order Details page,
									</p>
									<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
										Click on the “View Image Upload” button that appears once an
										upload is made, and select which uploads you want to remove.
									</p>
								</div>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 15</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How can I view my uploads on the order detail page?
								</h3>
								<p className="text-[13px] lg:leading-[20px] md:text-[18px] font-light">
									Click on the “View Image Upload” button that appears once an
									upload is made, to view uploads.
								</p>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									You can also add and remove uploads here.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 16</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Where can I resize a design to other sizes?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Use the “Add Design Extra” session on the Order Details page
									to select which page you want to resize.
								</p>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									To remove a resize, click on the cancel icon on the attached
									resize to remove.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 17</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What is “Mark as Confidential?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									These are classified or private design files that we are
									restricted from sharing on our platform as samples due to
									their confidential status.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 18</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How secure is the payment?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Our payments are secured by Paystack in line with their terms
									of service
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 19</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Where can I view my orders?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Once payment is made for an order, our confirmation popup page
									comes with a “View Order” button, click to view order.
									Alternatively, the buttom navigation bar has the “Order” tab,
									or view order in the profile tab too.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 20</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I get or download my orders on completion?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Once the order is completed, it is moved to the “Order
									History” tab of Design Summary. Open the order, the download
									options are visibly clear. You can download
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 21</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I get or download my orders on completion?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Once the order is completed, it is moved to the “Order
									History” tab of Design Summary. Open the order, the download
									options are visibly clear. You can download
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 22</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									When to use “Mark As Completed”?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Use “Mark As Completed” when an order session is complete,
									when you have received the final upload of the export formats.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 23</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									What is the &quot;Design Delivery Time&quot;?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									This is the time duration an order is to be delivered. Under
									normal circumstances, the order automatically closes when the
									countdown time elapses.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 24</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I get an order receipt?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Open a completed order, scroll down the page to view the
									“Generate Receipt” button, generate receipt to access receipt,
									then there’s an option to download (Jpeg, PDF) and share.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 25</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									Does an order close when the countdown time elapses?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Yes, under normal circumstances, the order automatically
									closes when the countdown time elapses.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 26</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How can I edit or make changes to a closed order?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									On the order page, go to “Order History”, you can edit from
									the list using the edit icon, you can also open the order to
									edit. Edit is only available on completed orders.
								</p>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
									<p className="font-normal text-sm md:text-lg">Question 27</p>
								</div>
								<div
									className="border-b max-w-[180px] lg:max-w-[280px] border-[#838383] md:border-gray-[#838383]"
									style={{ flex: 2 }}
								/>
							</div>
							<div className="px-4">
								<h3 className="font-bold pb-1 leading-5 pt-[11px] text-[#838383] text-sm lg:text-lg">
									How do I measure paper size for my order?
								</h3>
								<p className="text-[13px] leading-[20px] md:text-[18px] font-light">
									Use the traditional 30cm ruler. The ruler has two sides, one
									calibrated in CM, at 30cm, while the other is calibrated in
									INCH, at 12inches.
								</p>

								<div className="text-[13px] leading-[20px] md:text-[18px] font-light">
									<p>Here’s a tip:</p>
									<p>1cm = 10mm</p>
									<p>25cm = 1inch</p>
									<p>30cm = 1foot</p>
								</div>
							</div>
							<div className="pt-[14px] px-4 lg:px-0 lg:mx-auto lg:w-[80%]">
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
