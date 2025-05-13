/** @format */

import FacebookIcon from "@/app/icons/facebook";
import { UploadOption } from "../../design-plan/one-off/order-details/components/UploadFiles";
import { Image } from "antd";
import { WhatsAppIcon } from "@/app/icons/WhatsAppfill";
import { FaceBookIconFill } from "@/app/icons/facebookfill";
import { TwitterFillIcon } from "@/app/icons/twitterfill";
import { EmailIcon } from "@/app/icons/email";
import { CopyLinkIcon } from "@/app/icons/link";

interface shareOrderProps {
	open: boolean;
	closeModal: () => void;
}

export function ShareOrder(props: shareOrderProps) {
	return (
		<div
			className={`${
				props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
			} text-[#333333] fixed main-transition flex items-end lg:items-center sm:p-4 top-0 left-0 w-full h-full z-[2000]`}>
			<div className="bg-[#F0F0F0] 0 flex-1 relative z-[1000] max-w-full lg:max-w-lg lg:mx-auto sm:ml-14 p-4 py-6 mt-5">
				<p className="text-[#A8A8A8] text-base px-[14px] sm:text-lg">Share</p>
				<input
					type="file"
					className="hidden"
					name="image-upload"
					id="image-brief-upload"
				/>
				<input
					type="file"
					className="hidden"
					name="image-upload"
					id="document-brief-upload"
				/>
				<div className="my-2">
					<UploadOption
						rounded="top"
						title={"Facebook"}
						icon={
							<>
								<div className="hidden lg:flex items-center">
									<FaceBookIconFill />
								</div>
							</>
						}
						htmlFor="image-brief-upload"
						loading={false}
					/>
					<UploadOption
						title={"WhatsApp"}
						icon={
							<>
								<div className="hidden lg:flex items-center">
									<WhatsAppIcon />
								</div>
							</>
						}
						htmlFor="document-brief-upload"
						loading={false}
					/>

					<UploadOption
						title={"Twitter"}
						icon={
							<>
								<div className="hidden lg:flex items-center">
									<TwitterFillIcon />
								</div>
							</>
						}
						htmlFor="document-brief-upload"
						loading={false}
					/>

					<UploadOption
						title={"Email"}
						icon={
							<>
								<div className="hidden lg:flex items-center">
									<EmailIcon />
								</div>
							</>
						}
						htmlFor="document-brief-upload"
						loading={false}
					/>
					<UploadOption
						title={"Copy Link"}
						icon={
							<>
								<div className="hidden lg:flex items-center">
									<CopyLinkIcon />
								</div>
							</>
						}
						htmlFor="document-brief-upload"
						loading={false}
					/>
				</div>
			</div>
			<div
				onClick={props.closeModal}
				className="absolute cursor-pointer top-0 left-0 w-full h-full bg-[#00000028] z-[999]"></div>
		</div>
	);
}
