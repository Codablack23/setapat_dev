/** @format */

// import Header from "../components/header";

import { BackHeader2 } from "../../components/shared/BackHeader";
import LinedTitle from "../../profile/components/LinedTitle";
import Header from "../faqs/header";

export default function Page() {
	return (
		<section className="">
			<BackHeader2 title="Privacy Policy" />
			<div className="mx-[12px] lg:mx-4">
				<div className="lg:my-0 mt-0 lg:mx-auto mb-32 ">
					<LinedTitle title="Our Privacy Policy" />
					<div className="my-3">
						<h3 className="font-bold text-base md:text-lg">Introduction</h3>
						<p className="sm:font-normal font-light text-sm  md:text-lg">
							At Setapat, we are committed to protecting the privacy of our
							customers and users of our design services. This Privacy Policy
							outlines how we collect, use, and disclose personal information
							that we receive from our customers or users of our website or
							services. By using our website or services, you acknowledge that
							you have read, understood, and agreed to the terms of this Privacy
							Policy.{" "}
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-base md:text-lg">
							Information Collection
						</h3>
						<p className="sm:font-normal font-light text-sm md:text-lg">
							{" "}
							We may collect personal information from you when you use our
							services, register an account with us, or interact with our
							website. This may include your name, email address, phone number,
							billing and shipping address, and other contact information. We
							also collect design contents like logos, fonts, images, docs,
							audio, video solely for the purpose getting a design brief for
							projects. We may also collect non-personal information, such as
							your IP address, browser type, device type, and usage data, which
							may be collected automatically through cookies or other tracking
							technologies.
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-base md:text-lg">
							Use Of Information
						</h3>
						<p className="sm:font-normal font-light text-sm md:text-lg">
							We use the personal information we collect to provide our design
							services to you, to communicate with you about our services, to
							process your orders, to fulfill your requests, and to improve our
							services. We use the deliverables of our design services on our
							websites as samples of work done, however there is an option for
							users to prevents us from doing so by clicking on the “” on the
							Order Page (One-Off Plan) for highly sensitive and confidential
							files. We may also use your personal information to send you
							marketing communications about our services, promotions, and
							events. You may opt-out of receiving marketing communications at
							any time by following the instructions provided in the
							communication.{" "}
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-base md:text-lg">
							Disclosure of Information
						</h3>
						<p className="sm:font-normal font-light text-sm md:text-lg">
							We do not sell or rent your personal information to third parties.
							However, we may share your personal information with our service
							providers who help us provide our services, such as payment
							processors, shipping providers, and customer support services. We
							may also disclose your personal information if we are required to
							do so by law or in response to a court order or subpoena, or if we
							believe that such disclosure is necessary to protect our rights or
							the rights of others, to investigate fraud or other illegal
							activities, or to prevent harm.{" "}
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-base md:text-lg">Data Security</h3>
						<p className="sm:font-normal font-light text-sm md:text-lg">
							We take reasonable measures to protect your personal information
							from unauthorized access, use, or disclosure. We use
							industry-standard encryption to protect your data during
							transmission, and we store your data in secure servers. However,
							no method of transmission over the internet or electronic storage
							is completely secure, and we cannot guarantee absolute security of
							your data. If you have any concerns about the security of your
							data, please contact us at setapatsystems@gmail.com{" "}
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-base md:text-lg">
							Changes to the Privacy Policy
						</h3>
						<p className="sm:font-normal font-light text-sm md:text-lg">
							We may update this Privacy Policy from time to time by posting a
							new version on our website. We encourage you to review this
							Privacy Policy periodically to stay informed about our information
							practices. Contact Us: If you have any questions or concerns about
							this Privacy Policy, please contact us at setapatsystems@gmail.com
						</p>
					</div>
					<div className="my-3">
						<h3 className="font-bold text-base md:text-lg">Contact Us</h3>
						<p className="sm:font-normal font-light text-sm md:text-lg">
							If you have any questions or concerns about this Privacy Policy,
							please contact us at setapatsystems@gmail.com
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
