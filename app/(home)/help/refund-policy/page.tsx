/** @format */

import { BackHeader2 } from "../../components/shared/BackHeader";
import LinedTitle from "../../profile/components/LinedTitle";
import Header from "../faqs/header";

// import Header from "../components/header";
export default function Page() {
	return (
		<section className="text-sm max-w-[1126px] mx-auto px-4 sm:text-lg font-light">
			<BackHeader2 title="refund policy" />
			<div className="lg:px-4 px-[12px]">
				<div className="lg:mt-[5px] pt-[0px] lg:pt-0 mb-32 lg:mx-auto">
					<LinedTitle
						title={<p className="font-medium">Our Refund Policy</p>}
					/>
					<div className="my-3">
						<p>
							Thank you for choosing our online design company for your design
							needs. To ensure a seamless experience for both parties, we have
							established a non-refundable payment policy that is designed to
							protect our business and guarantee that you receive quality design
							services.{" "}
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-sm md:text-base">Payment Terms</h3>
						<div>
							<p>- All payments are to be made in Naira.</p>
							<p>
								- A deposit of 100% of the total project fee is required to
								begin work
							</p>
							<p>
								- If the project exceeds the original scope, additional fees may
								apply and will be made before work commences.
							</p>
							<p>
								- We reserve the right to stop work on a project if the process
								ends and the user refuses to acknowledge so. User can press the
								“Mark as Complete” button to signify the end of a design order.
							</p>
						</div>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-sm md:text-base">
							Cancellation Policy
						</h3>
						<div>
							<p>
								- Once payment is made and work has commenced, the project
								cannot be canceled.
							</p>
							<p>
								- If the project is canceled through our internal chat room
								before work commences, the payment is non-refundable.
							</p>
							<p>
								{" "}
								- If the project is canceled due to unforeseen circumstances,
								such as illness or death, we will review each case on a
								case-by-case basis and may offer a partial refund at our
								discretion
							</p>
						</div>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-sm md:text-base">Refund Policy</h3>
						<div>
							<p>- All payments are non-refundable.</p>
							<p>
								- We guarantee that our designs will meet the specifications
								outlined in the project brief and that we will work with you
								until you are satisfied with the final product under the project
								duration time frame.
							</p>
							<p>
								{" "}
								- However, we do not offer refunds for work completed or for any
								reason. By making a payment to Setapat, you agree to these
								payment terms, cancellation policy, and refund policy. We
								reserve the right to change these policies at any time with a
								30days notice. If you have any questions or concerns about our
								payment policy, please feel free to contact us before making a
								payment.
							</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
