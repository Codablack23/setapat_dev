/** @format */

import Spinner from "@/app/(home)/components/Spinner";
import { ChatContext } from "@/app/contexts/ChatContext";
import AttachmentPin from "@/app/icons/file-attachment";
import { fileFormats } from "@/lib/constants";
import { AttachmentModalProps } from "@/lib/interfaces";
import Firebase from "@/services/Firebase";
import { Image, message } from "antd";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { AttachmentPopup } from "./AttachmentPopup";
import useModal from "@/hooks/useModal";
import { AttachmentTypes } from "@/services/Chat";
import CloseCircleIcon from "@/app/icons/closeicon";

export function AttachmentButton() {
	const [file, setFile] = useState<File | null>(null);
	const [open, openPopup, closePopup] = useModal(false);
	const [previewOpen, openPreview, closePreview] = useModal(false);
	const [attachmentType, setAttachmentType] = useState<AttachmentTypes | null>(
		null,
	);

	function handleSelectFile(files: FileList, type?: AttachmentTypes) {
		setFile(files.item(0));
		if (type) {
			setAttachmentType(type);
		}
		openPreview();
	}

	return (
		<>
			<AttachmentPopup
				onSelectFile={handleSelectFile}
				closeModal={closePopup}
				open={open}
			/>
			<button type="button" onClick={openPopup} className="curson-pointer">
				<AttachmentPin
					className="hidden md:inline-block"
					height={26}
					width={26}
				/>
				<AttachmentPin className="md:hidden" height={24} width={20} />
			</button>
			{previewOpen && (
				<AttachmentModal
					onSuccess={() => {
						closePreview();
						closePopup();
					}}
					file={file}
					closeModal={closePreview}
					attachmentType={attachmentType}
				/>
			)}
		</>
	);
}

export function AttachmentModal(
	props: AttachmentModalProps & {
		file: File | null;
		onSuccess: () => void;
		attachmentType?: AttachmentTypes | null;
	},
) {
	const { sendMessage } = useContext(ChatContext);

	const fileUrl = useMemo(
		() => props.file && URL.createObjectURL(props.file),
		[props.file],
	);

	const [caption, setCaption] = useState("");
	const [uploading, setUploading] = useState(false);

	const [text, setText] = useState("");
	const inputRef = useRef<HTMLTextAreaElement>(null);
	const ref = useRef<HTMLDivElement>(null);

	// detect type (kept inside the component)
	const getAttachmentType = (file: File): AttachmentTypes => {
		const mime = file.type.toLowerCase();
		const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

		if (mime.startsWith("image/")) return AttachmentTypes.IMAGE;
		if (mime.startsWith("video/")) return AttachmentTypes.VIDEO;
		if (mime.startsWith("audio/")) return AttachmentTypes.AUDIO;

		// Common document extensions
		const docExts = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt"];
		if (docExts.includes(ext)) return AttachmentTypes.DOCUMENT;

		return AttachmentTypes.DOCUMENT;
	};

	const handleAddAttachment = async () => {
		if (!props.file) return;
		setUploading(true);
		try {
			const file_url = await Firebase.uploadFiles(props.file);
			if (!file_url) throw new Error("Sorry could not upload attachment");

			const file = props.file as File;
			const type = props.attachmentType ?? getAttachmentType(file);

			sendMessage({
				content: caption,
				attachments: [
					{
						name: file.name,
						file_url,
						type,
						file_size: file.size,
						extension: file.name.split(".").pop() ?? "",
					},
				],
			});

			props.onSuccess();
		} catch (e) {
			const errMessage = (e as Error)?.message;
			message.error(errMessage ?? "Sorry could not upload attachment");
		} finally {
			setUploading(false);
		}
	};

	useEffect(() => {
		if (inputRef.current) {
			inputRef.current.style.height = "auto";
			const scrollHeight = inputRef.current.scrollHeight;
			inputRef.current.style.height = `${scrollHeight}px`;

			// Adjust container layout based on textarea height
			if (scrollHeight > 40) {
				ref.current?.classList.remove("flex");
			} else {
				ref.current?.classList.add("flex");
			}
		}
	}, [text, caption]);

	return (
		<div className="bg-[rgba(0,0,0,0.3)] z-[1000000] flex items-center px-4 justify-center fixed top-0 left-0 w-full h-full">
			<div className="flex-1 lg:max-w-[450px] py-3 lg:py-4 bg-white card rounded-md">
				<header className="flex items-center justify-between px-3">
					<p className="text-sm lg:text-lg font-normal">Send Attachment</p>
					<button
						disabled={uploading}
						onClick={props.closeModal}
						className="disabled:cursor-not-allowed">
						<CloseCircleIcon className="lg:hidden" />
						<CloseCircleIcon
							className="hidden lg:block"
							width={48}
							height={48}
						/>
					</button>
				</header>

				{/* Preview section */}
				<div className="mx-auto lg:w-full px-3 h-[198px] lg:h-[250px] flex items-center justify-center relative my-3 lg:my-4">
					{uploading && (
						<div className="absolute h-full w-full bg-[rgba(250,250,250,0.4)] backdrop-blur-[2px] top-0 z-[10] flex items-center justify-center">
							<Spinner />
						</div>
					)}

					{props.file &&
						(() => {
							const type = getAttachmentType(props.file);
							if (type === AttachmentTypes.IMAGE) {
								return (
									<Image
										src={fileUrl ?? ""}
										preview={false}
										height={"100%"}
										width={"100%"}
										className="w-full object-contain"
										alt={props.file?.name}
									/>
								);
							}
							if (type === AttachmentTypes.VIDEO) {
								return (
									<video
										controls
										className="w-full h-full object-contain"
										src={fileUrl ?? ""}
									/>
								);
							}
							if (type === AttachmentTypes.AUDIO) {
								return (
									<audio controls src={fileUrl ?? ""} className="w-full" />
								);
							}
							return (
								<div className="text-gray-600 text-sm text-center">
									<p className="font-medium">{props.file?.name}</p>
									<p>{props.file?.type || "Unknown file type"}</p>
								</div>
							);
						})()}
				</div>

				{/* Caption + Send */}
				<div className="flex gap-3 lg:gap-4 items-center justify-between px-3 my-2">
					<div ref={ref} className="lg:max-w-[280px] w-[230px] lg:pt-5">
						<textarea
							ref={inputRef}
							onChange={(e) => setCaption(e.target.value)}
							value={caption}
							rows={1}
							style={{
								outline: "none",
								wordBreak: "break-word",
								textWrap: "wrap",
							}}
							placeholder="Add Caption"
							className="w-full h-[24px] overflow-hidden text-base lg:h-[20px] px-2 flex-1 lg:text-base resize-none border-b border-gray-300"
						/>
					</div>
					<div className="flex items-center justify-between px-6 font-bold bg-dark rounded-lg text-white w-[71px] h-[24px] lg:w-[181px] lg:h-[51px]">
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
