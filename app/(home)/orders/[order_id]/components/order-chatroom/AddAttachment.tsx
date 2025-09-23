/** @format */

import Spinner from "@/app/(home)/components/Spinner";
import { AuthContext } from "@/app/contexts/AuthContext";
import { ChatContext } from "@/app/contexts/ChatContext";
import AttachmentPin from "@/app/icons/file-attachment";
import { fileFormats } from "@/lib/constants";
import { useOrderDetail } from "@/lib/hooks";
import { AttachmentButtonProps, AttachmentModalProps } from "@/lib/interfaces";
import Firebase from "@/services/Firebase";
import { Image, message } from "antd";
import { useParams } from "next/navigation";
import { useContext, useState } from "react";
import { Data } from "../../interfaces";
import { OrderDetailContext } from "@/app/contexts/OrderContext";
import { UploadChatAttachmentBrief } from "@/app/(home)/design-plan/one-off/order-details/components/UploadChatAttachmentBrief";

export function AttachmentButton(props: AttachmentButtonProps) {
	const [open, setOpen] = useState(false);

	const openModal = () => setOpen(true);
	const closeModal = () => setOpen(false);
	return (
		<>
			<UploadChatAttachmentBrief open={open} closeModal={closeModal} />
			<label htmlFor="attachment" className="curson-pointer">
				<AttachmentPin
					className="hidden md:inline-block"
					height={26}
					width={26}
				/>
				<AttachmentPin className="md:hidden" height={24} width={20} />
			</label>
			<input
				onClick={openModal}
				accept={fileFormats.join(",")}
				onInput={props.handleSelect}
				// type="file"
				name=""
				id="attachment"
				className="hidden"
			/>
		</>
	);
}

export function AttachmentModal(
	props: AttachmentModalProps & { asset?: Data },
) {
	const { order } = useContext(OrderDetailContext);
	const {
		setMessage,
		message: caption,
		sendMessage,
		asset: contextAsset,
	} = useContext(ChatContext);

	const asset = props.asset ?? contextAsset;
	const handleSubmit = (assets: Data[]) => {
		sendMessage({
			message: caption,
			attachments: assets,
			orderId: order?.id ?? "",
			sent: false,
			loading: true,
		});
	};

	const [uploading, setUploading] = useState(false);
	const handleAddAttachment = async () => {
		setUploading(true);

		const assetURL = await Firebase.uploadFiles(asset?.file as File);
		setUploading(false);

		if (!assetURL) {
			message.error("Sorry could not upload attachment");
			return;
		}
		props.closeModal();

		const fileType = asset?.file.type as string;

		handleSubmit([
			{
				name: asset?.name as string,
				size: asset?.size as number,
				type: fileType.slice(fileType.indexOf("/") + 1),
				fileURL: assetURL,
			},
		]);
	};
	return (
		<div className="bg-[rgba(0,0,0,0.3)] z-50 flex items-center px-4 justify-center fixed top-0 left-0 w-full h-full">
			<div className="flex-1 lg:max-w-[450px] lg:max-h-[450px] py-3 lg:py-4 bg-white card rounded-md">
				<header className="flex items-center justify-between px-3">
					<p className="text-sm lg:text-lg font-normal">Send Attachment</p>
					<button
						disabled={uploading}
						onClick={props.closeModal}
						className="disabled:cursor-not-allowed">
						<Image
							src="/icons/cancel_fill.svg"
							alt="close icon"
							width={24}
							height={24}
							preview={false}
						/>
					</button>
				</header>
				<div className="mx-auto lg:w-full px-3 h-[198px] lg:h-[250px] flex items-center justify-center relative my-3 lg:my-4">
					{uploading && (
						<div className="absolute h-full w-full bg-[rgba(250,250,250,0.4)] backdrop-blur-[2px] top-0 z-[10] flex items-center justify-center">
							<Spinner />
						</div>
					)}
					<Image
						src={asset?.fileURL}
						preview={false}
						height={"100%"}
						className="w-full object-contain"
						alt={asset?.name}
					/>
				</div>
				<div className="flex lg:gap-4 items-center justify-between px-3 my-2">
					<input
						onChange={(e) => setMessage(e.target.value)}
						value={caption}
						style={{ outline: "none" }}
						type="text"
						placeholder="Add Caption"
						className="w-full px-2 py-1 lg:w-[260px] text-base border-b border-gray-300"
					/>
					<div className="flex items-center justify-between px-6 font-bold bg-setapat-black rounded-lg text-white w-[71px] h-[24px] lg:w-[181px] lg:h-[51px]">
						<button
							disabled={uploading}
							onClick={handleAddAttachment}
							className="disabled:cursor-not-allowed w-full flex items-center justify-center  mx-auto font-normal text-sm lg:text-lg">
							Send
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
