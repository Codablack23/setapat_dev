/** @format */

import CustomButton from "../../components/CustomButton";
import { BackHeader2 } from "../../components/shared/BackHeader";
import Image from "next/image";

export default function Page() {
	return (
		<section className="text-xs  sm:text-base max-w-[1126px] mx-auto">
			<div className="lg:px-1 pr-[14px] lg:pr-0">
				<BackHeader2 title="Customer Support" />
			</div>
			<div className="">
				<div className="lg:my-8 max-w-[615px] px-4 lg:px-0 mx-auto">
					<div>
						<header className="h-14 px-[14px] sm:h-[79px] lg:my-2 flex items-center gap-3 bg-[#E3E3E3]">
							<div className="h-6 w-6 md:hidden items-center justify-center">
								<Image
									src={"/icons/customer.svg"}
									alt="a lady with a headset icon"
									width={24}
									height={24}
								/>
							</div>
							<div className="h-[36px] w-[36px] hidden lg:flex items-center justify-center">
								<Image
									src={"/icons/customer.svg"}
									alt="a lady with a headset icon"
									width={36}
									height={36}
								/>
							</div>
							<p className="font-semibold capitalize text-sm md:text-lg">
								Customer Support
							</p>
						</header>

						<div className="">
							<div className="lg:mt-[25px] mt-[28px] text-sm lg:text-lg">
								<h1 className="font-bold capitalize">Got a question? </h1>
								<p className="font-light leading-5">
									We’re just one click away. Hit the WhatsApp button and let’s
									sort it out together.
								</p>
							</div>

							<div className="lg:w-[85%] w-full mt-[28px] lg:mt-[25px]">
								<CustomButton
									href="https://wa.me/message/L42RAH5BAFGJA1"
									newTab={true}>
									Chat Here
								</CustomButton>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
