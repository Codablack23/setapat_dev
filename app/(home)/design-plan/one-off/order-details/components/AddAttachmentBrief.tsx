/** @format */
"use client";
import AttachmentPin from "@/app/icons/file-attachment";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { UploadAttachmentBrief } from "./UploadFiles";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import { AttachmentTypes } from "@/services/Chat";
import Firebase from "@/services/Firebase";
import { BriefAttachment, BriefAttachmentType } from "../../interfaces";
import { Image, message } from "antd";
import CloseCircleIcon from "@/app/icons/closeicon";
import Spinner from "@/app/(home)/components/Spinner";
import { AttachmentPopup } from "@/app/(home)/orders/[order_id]/components/order-chatroom/AttachmentPopup";
import useModal from "@/hooks/useModal";
import DocumentIcon from "@/app/icons/document";

export default function AddAttachmentBrief() {
	const [open, openPopup, closePopup] = useModal(false);
	const [file, setFile] = useState<File | null>(null);
	const [previewOpen, openPreview, closePreview] = useModal(false);
	const [attachmentType, setAttachmentType] = useState<BriefAttachmentType | null>(
			null,
		);

	function handleSelectFile(files: FileList, type?: AttachmentTypes) {
		setFile(files.item(0));
		openPreview();
		
		if (type) {
			setAttachmentType(type.toString() as BriefAttachmentType);
		}
	}

	return (
		<>
			<AttachmentPopup

				onSelectFile={handleSelectFile}
				open={open}
				closeModal={closePopup}
			/>
			<button
				onClick={openPopup}
				className="h-12 w-9 inline-flex items-center justify-center">
				<AttachmentPin className="hidden lg:block" width={24} height={24} />
				<AttachmentPin className="lg:hidden" width={22} height={24} />
			</button>
			{previewOpen && (
				<AttachmentModal
					onSuccess={() => {
						closePreview();
						closePopup();
					}}
					file={file}
					closeModal={closePreview}
					attachmentType={attachmentType? attachmentType : undefined}
				/>
			)}
		</>
	);
}

export interface AttachmentModalProps {
	closeModal: () => void;
	attachmentType?: BriefAttachmentType;
}

function AttachmentModal(
	props: AttachmentModalProps & {
		file: File | null;
		onSuccess: () => void;
	},
) {
	const { setBriefAttachment, briefAttachment } =
		useContext(OrderDetailsContext);

	const fileUrl = useMemo(
		() => props.file && URL.createObjectURL(props.file),
		[props.file],
	);

	const [text, setText] = useState("");
	const inputRef = useRef<HTMLTextAreaElement>(null);
	const ref = useRef<HTMLDivElement>(null);

	const [caption, setCaption] = useState("");
	const [uploading, setUploading] = useState(false);

	// detect type (kept inside the component)
	const getAttachmentType = (file: File): BriefAttachmentType => {
		const mime = file.type.toLowerCase();
		const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

		if (mime.startsWith("image/")) return "image";
		if (mime.startsWith("video/")) return "video";
		if (mime.startsWith("audio/")) return "audio";

		// Common document extensions
		const docExts = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt"];
		if (docExts.includes(ext)) return "document";

		return "document";
	};

	const handleAddAttachment = async () => {
		if (!props.file) return;
		setUploading(true);
		try {
			const file_url = await Firebase.uploadFiles(props.file);
			if (!file_url) throw new Error("Sorry could not upload attachment");

			const file = props.file as File;
			const type = getAttachmentType(file);

			const updatedBriefAttachment: BriefAttachment[] = [
				...briefAttachment,
				{
					caption,
					fileSize: file.size,
					type: props.attachmentType ?? type,
					name: file.name,
					extension: file.name.split(".").pop() ?? "",
					fileURL: file_url as string,
				},
			];

			setBriefAttachment(updatedBriefAttachment);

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
			<div className="flex-1 lg:max-w-[425px] py-3 lg:py-4 bg-white card rounded-md">
				<header className="flex items-center justify-between pl-3">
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
				<div className="mx-auto lg:mx-none lg:w-full h-[300px] px-3 lg:h-[385px] flex items-center justify-center relative my-3 lg:my-4">
					{uploading && (
						<div className="absolute h-full w-full bg-[rgba(250,250,250,0.4)] backdrop-blur-[2px] top-0 z-[10] flex items-center justify-center">
							<Spinner />
						</div>
					)}

					{props.file &&
						(() => {
							const type =
								props.attachmentType ?? getAttachmentType(props.file);
							if (type === "image") {
								return (
									<div className=" flex items-center justify-center w-full h-[300px] lg:h-[400px]">
										<Image
											src={fileUrl ?? ""}
											preview={false}
											height={"100%"}
											width={"100%"}
											className="w-full  object-contain"
											alt={props.file?.name}
										/>
									</div>
								);
							}

							return (
								<div className="">
									<DocumentIcon />
								</div>
							);
						})()}
				</div>

				{/* Caption + Send */}
				<div className="flex gap-3 lg:gap-4 items-center justify-between px-3 lg:pt-3">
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
							className="w-full h-[24px] text-base lg:h-[20px] px-2 flex-1 lg:text-base resize-none border-b border-gray-300"
						/>
					</div>
					<div className="flex items-center justify-between px-6 font-bold bg-setapat-black rounded-lg text-white flex-1 w-[41px] h-[24px] lg:w-[181px] lg:h-[48px]">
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
// "use client";
// import AttachmentPin from "@/app/icons/file-attachment";
// import { useContext, useEffect, useMemo, useRef, useState } from "react";
// import { UploadAttachmentBrief } from "./UploadFiles";
// import { OrderDetailsContext } from "../../context/OrderDetailsContext";
// import { AttachmentTypes } from "@/services/Chat";
// import Firebase from "@/services/Firebase";
// import { BriefAttachment, BriefAttachmentType } from "../../interfaces";
// import { Image, message } from "antd";
// import CloseCircleIcon from "@/app/icons/closeicon";
// import Spinner from "@/app/(home)/components/Spinner";
// import { AttachmentPopup } from "@/app/(home)/orders/[order_id]/components/order-chatroom/AttachmentPopup";
// import useModal from "@/hooks/useModal";
// import DocumentIcon from "@/app/icons/document";

// export default function AddAttachmentBrief() {
// 	const [open, openPopup, closePopup] = useModal(false);
// 	const [file, setFile] = useState<File | null>(null);
// 	const [previewOpen, openPreview, closePreview] = useModal(false);

// 	function handleSelectFile(files: FileList) {
// 		setFile(files.item(0));
// 		openPreview();
// 	}

// 	return (
// 		<>
// 			<AttachmentPopup
// 				onSelectFile={handleSelectFile}
// 				open={open}
// 				closeModal={closePopup}
// 			/>
// 			<button
// 				onClick={openPopup}
// 				className="h-12 w-9 inline-flex items-center justify-center">
// 				<AttachmentPin className="hidden lg:block" width={24} height={24} />
// 				<AttachmentPin className="lg:hidden" width={22} height={24} />
// 			</button>
// 			{previewOpen && (
// 				<AttachmentModal
// 					onSuccess={() => {
// 						closePreview();
// 						closePopup();
// 					}}
// 					file={file}
// 					closeModal={closePreview}
// 				/>
// 			)}
// 		</>
// 	);
// }

// export interface AttachmentModalProps {
// 	closeModal: () => void;
// 	attachmentType?: BriefAttachmentType;
// }

// function AttachmentModal(
// 	props: AttachmentModalProps & {
// 		file: File | null;
// 		onSuccess: () => void;
// 	},
// ) {
// 	const { setBriefAttachment, briefAttachment } =
// 		useContext(OrderDetailsContext);

// 	const fileUrl = useMemo(
// 		() => props.file && URL.createObjectURL(props.file),
// 		[props.file],
// 	);

// 	const [caption, setCaption] = useState("");
// 	const [uploading, setUploading] = useState(false);

// 	// detect type (kept inside the component)
// 	const getAttachmentType = (file: File): BriefAttachmentType => {
// 		const mime = file.type.toLowerCase();
// 		const ext = file.name.split(".").pop()?.toLowerCase() ?? "";

// 		if (mime.startsWith("image/")) return "image";
// 		if (mime.startsWith("video/")) return "video";
// 		if (mime.startsWith("audio/")) return "audio";

// 		// Common document extensions
// 		const docExts = ["pdf", "doc", "docx", "xls", "xlsx", "ppt", "pptx", "txt"];
// 		if (docExts.includes(ext)) return "document";

// 		return "document";
// 	};

// 	const handleAddAttachment = async () => {
// 		if (!props.file) return;
// 		setUploading(true);
// 		try {
// 			const file_url = await Firebase.uploadFiles(props.file);
// 			if (!file_url) throw new Error("Sorry could not upload attachment");

// 			const file = props.file as File;
// 			const type = getAttachmentType(file);

// 			const updatedBriefAttachment: BriefAttachment[] = [
// 				...briefAttachment,
// 				{
// 					caption,
// 					fileSize: file.size,
// 					type: props.attachmentType ?? type,
// 					name: file.name,
// 					extension: file.name.split(".").pop() ?? "",
// 					fileURL: file_url as string,
// 				},
// 			];

// 			setBriefAttachment(updatedBriefAttachment);

// 			props.onSuccess();
// 		} catch (e) {
// 			const errMessage = (e as Error)?.message;
// 			message.error(errMessage ?? "Sorry could not upload attachment");
// 		} finally {
// 			setUploading(false);
// 		}
// 	};

// 	const [text, setText] = useState("");

// 	// Refs for auto-resizing textarea and styling wrapper
// 	const inputRef = useRef<HTMLTextAreaElement>(null);
// 	const ref = useRef<HTMLDivElement>(null);

//           {props.file &&
//             (() => {
//               const type = props.attachmentType ?? getAttachmentType(props.file);
//               if (type === "image") {
//                 return (
//                   <Image
//                     src={fileUrl ?? ""}
//                     preview={false}
//                     height={"100%"}
//                     width={"100%"}
//                     className="w-full object-contain"
//                     alt={props.file?.name}
//                   />
//                 );
//               }

//               return (
//                 <div className="">
//                  <DocumentIcon/>
//                 </div>
//               );
//             })()}
//         </div>

// 			// Adjust container layout based on textarea height
// 			if (scrollHeight > 40) {
// 				ref.current?.classList.remove("flex");
// 			} else {
// 				ref.current?.classList.add("flex");
// 			}
// 		}
// 	}, [text, briefAttachment]);

// 	return (
// 		<div className="bg-[rgba(0,0,0,0.3)] z-[1000000] flex items-center px-4 justify-center fixed top-0 left-0 w-full h-full">
// 			<div className="flex-1 lg:max-w-[450px] lg:max-h-full py-1 lg:py-2 bg-white card rounded-md">
// 				<header className="flex items-center justify-between pl-3 lg:px-3">
// 					<p className="text-sm lg:text-lg font-normal">Send Attachment</p>
// 					<button
// 						disabled={uploading}
// 						onClick={props.closeModal}
// 						className="disabled:cursor-not-allowed">
// 						<CloseCircleIcon className="lg:hidden" />
// 						<CloseCircleIcon
// 							className="hidden lg:block"
// 							width={48}
// 							height={48}
// 						/>
// 					</button>
// 				</header>

// 				{/* Preview section */}
// 				<div className="mx-auto lg:mx-none lg:w-full px-3 h-[198px] lg:h-[400px] flex items-center justify-center relative my-3 lg:my-4">
// 					{uploading && (
// 						<div className="absolute h-full w-full bg-[rgba(250,250,250,0.4)] backdrop-blur-[2px] top-0 z-[10] flex items-center justify-center">
// 							<Spinner />
// 						</div>
// 					)}

// 					{props.file &&
// 						(() => {
// 							const type = getAttachmentType(props.file);
// 							if (type === "image") {
// 								return (
// 									<div className=" w-full">
// 										<Image
// 											src={fileUrl ?? ""}
// 											preview={false}
// 											height={"100%"}
// 											width={"100%"}
// 											className="w-full object-contain"
// 											alt={props.file?.name}
// 										/>
// 									</div>
// 								);
// 							}
// 							if (type === "video") {
// 								return (
// 									<video
// 										controls
// 										className="w-full h-full object-contain"
// 										src={fileUrl ?? ""}
// 									/>
// 								);
// 							}
// 							if (type === "audio") {
// 								return (
// 									<audio controls src={fileUrl ?? ""} className="w-full" />
// 								);
// 							}
// 							return (
// 								<div className="text-gray-600 text-sm text-center">
// 									<p className="font-medium">{props.file?.name}</p>
// 									<p>{props.file?.type || "Unknown file type"}</p>
// 								</div>
// 							);
// 						})()}
// 				</div>

// 				{/* Caption + Send */}
// 				<div className="flex gap-3 lg:gap-4 items-center justify-between px-3 my-2">
// 					<div className="lg:max-w-[280px] max-w-[230px]">
// 						<textarea
// 							onChange={(e) => setCaption(e.target.value)}
// 							value={caption}
// 							style={{
// 								outline: "none",
// 								wordBreak: "break-word",
// 								textWrap: "wrap",
// 								overflowWrap: "anywhere",
// 								whiteSpace: "pre-wrap",
// 							}}
// 							placeholder="Add Caption"
// 							className="w-full h-6 text-sm px-2 break-words resize-none overflow-hidden lg:text-base border-b border-gray-300"
// 						/>
// 					</div>
// 					<div className="flex items-center justify-between px-6 font-bold bg-setapat-black rounded-lg text-white flex-1 w-[41px] h-[24px] lg:w-[181px] lg:h-[48px]">
// 						<button
// 							disabled={uploading}
// 							onClick={handleAddAttachment}
// 							className="disabled:cursor-not-allowed w-full flex items-center justify-center  mx-auto font-normal text-sm lg:text-lg">
// 							Send
// 						</button>
// 					</div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }
