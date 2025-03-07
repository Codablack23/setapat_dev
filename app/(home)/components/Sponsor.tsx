/** @format */

"use client";

import { Image } from "antd";

export default function Sponsors() {
	return (
		<section className="main-container lg:pt-[40px] pt-[37px]">
			<p className="font-normal leading-4 text-base lg:text-[24px] lg:font-bold">
				We design for these brands <br className="md:hidden" /> and a thousand
				more others.
			</p>

			<div className="grid grid-cols-3 lg:grid-cols-6 mt-[20px]">
				<div className="sponsor-img-container">
					<Image
						width={"100%"}
						src={"/images/sponsor1.png"}
						alt="sponsor1"
						preview={false}
					/>
				</div>
				<div className="sponsor-img-container">
					<Image
						width={"100%"}
						src={"/images/sponsor2.png"}
						alt="sponsor2"
						preview={false}
					/>
				</div>
				<div className="sponsor-img-container">
					<Image
						width={"100%"}
						src={"/images/sponsor3.png"}
						alt="sponsor3"
						preview={false}
					/>
				</div>
				<div className="sponsor-img-container">
					<Image
						width={"100%"}
						src={"/images/sponsor4.png"}
						alt="sponsor4"
						preview={false}
					/>
				</div>
				<div className="sponsor-img-container">
					<Image
						width={"100%"}
						src={"/images/sponsor5.png"}
						alt="sponsor5"
						preview={false}
					/>
				</div>
				<div className="sponsor-img-container">
					<Image
						width={"100%"}
						src={"/images/sponsor6.png"}
						alt="sponsor6"
						preview={false}
					/>
				</div>
			</div>
		</section>
	);
}
