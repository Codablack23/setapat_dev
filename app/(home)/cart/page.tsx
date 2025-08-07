/** @format */

"use client";
import Link from "next/link";
import Header from "./components/header";
import CartIcon from "@/app/icons/cart";
import CardIcon from "@/app/icons/card";
import RightIcon from "@/app/icons/right-icon";
import BottomBar from "../BottomBar";
import LinedTitle from "../profile/components/LinedTitle";
import { BackHeader2, BackHeaderWithoutArrow } from "../components/shared/BackHeader";

const helpLinks = [
	{
		id: 1,
		href: "/orders/",
		title: "Orders Summary",
		Icon: CartIcon,
	},
	{
		id: 2,
		href: "/profile/payment-method",
		title: "Payment Method",
		Icon: CardIcon,
	},
];

export default function Page() {
	return (
		<section className="max-w-[1126px] px-4 md:mx-auto min-h-[80vh]">
			<BackHeaderWithoutArrow title="Cart" />
			<section className="max-w-[620px] mx-0 md:mx-auto">
				<LinedTitle title={"My Cart"} />
				<div>
					<ul className="">
						{helpLinks.map((link) => (
							<Link key={link.id} href={link.href}>
								<li className="flex px-[14px] sm:px-[14px] gap-[7px] sm:gap-3 h-9 sm:h-[51px] mb-[7px] hover:bg-[#333333] hover:text-white transition-all text-sm md:text-lg items-center bg-gray-100 font-bold">
									<span className="inline-flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
										<link.Icon
											className="lg:hidden"
											height={"24px"}
											width={"24px"}
										/>
										<link.Icon
											className="hidden lg:inline"
											height={"36px"}
											width={"36px"}
										/>
									</span>
									<p className="flex items-center font-medium text-[12px] sm:text-lg">
										{link.title}
									</p>
									<button className="ml-auto flex items-center justify-center h-6 w-6 sm:h-9 sm:w-9">
										<RightIcon
											className="hidden md:inline"
											height={"36px"}
											width={"36px"}
										/>
										<RightIcon className="md:hidden" />
									</button>
								</li>
							</Link>
						))}
					</ul>
				</div>
			</section>
		</section>
	);
}
