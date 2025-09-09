/** @format */

import { Image } from "antd";
import { ReactNode, useContext, useEffect, useState } from "react";
import Firebase from "@/services/Firebase";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import Spinner from "@/app/(home)/components/Spinner";
import StarIcon from "@/app/icons/star";
import { BriefAttachment, BriefAttachmentType } from "../../interfaces";
import { useAlert } from "@/app/contexts/Alert";
import useModal from "@/hooks/useModal";
import { AttachmentModal } from "@/app/(home)/orders/[order_id]/components/order-chatroom/AddAttachment";

interface UploadedFiles extends File {
	uploadURL: string | null;
	extension?: string;
}

type VoidSuccessFunction = (value: string[], files?: UploadedFiles[]) => void;
type AttachmentTypeHandler = (value: string) => BriefAttachmentType;
type HandleFileChange = (selectedFiles: FileList | null) => Promise<void>;
type UseUpload = (
	onSuccess: VoidSuccessFunction,
) => [boolean, HandleFileChange];

const getAttachmentType: AttachmentTypeHandler = (fileType: string) => {
	if (fileType.includes("image")) return "image";
	if (fileType.includes("audio")) return "audio";
	if (fileType.includes("video")) return "video";
	return "document";
};

const useUpload: UseUpload = (onSuccess) => {
	const [loading, setLoading] = useState(false);
	const { openAlert } = useAlert();

	const handleChange = async (selectedFiles: FileList | null) => {
		setLoading(true);
		try {
			const files = convertFileList(selectedFiles as FileList);
			const promises = await Promise.all(
				files.map(async (file) => {
					const uploads = await Firebase.uploadFiles(file);

					const uploadedFiles = {
						...file,
						name: file.name,
						extension: file.type.slice(file.type.indexOf("/") + 1),
						type: file.type,
						size: file.size,
						uploadURL: uploads,
					};
					return uploadedFiles;
				}),
			);

			const uploadedFiles = promises.filter((file) => file.uploadURL != null);
			const uploads: string[] = uploadedFiles.map(
				(file) => file.uploadURL,
			) as string[];
			setLoading(false);

			onSuccess(uploads as string[], uploadedFiles);
		} catch (error) {
			const message =
				(error as Error).message ??
				"Sorry could not upload images at this time please try again later";

			openAlert({
				alertType: "error",
				message,
			});
		} finally {
			setLoading(false);
		}
	};

	return [loading, handleChange];
};

interface FileData {
	url?: string;
	[key: string]: any;
}

interface UploadProps {
	open: boolean;
	closeModal: () => void;
	uploads: FileData[];

	/** Called after a successful upload for the first uploaded file */
	onSelect?: (asset: {
		name: string;
		size: number;
		type: string;
		fileURL: string;
		file?: File;
	}) => void;
}

interface UploadAttachmentProps {
	open: boolean;
	closeModal: () => void;
	upload?: UploadProps;
}

const convertFileList = (allFiles: FileList) => {
	const fileList: File[] = [];
	for (let index = 0; index < (allFiles as FileList).length; index++) {
		const item = allFiles.item(index);
		if (item) {
			fileList.push(item);
		}
	}
	return fileList;
};

interface UploadOptionProps {
	loading?: boolean;
	title: string;
	disabled?: boolean;
	rounded?: "top" | "bottom" | "none";
	icon: ReactNode;
	htmlFor?: string;
	onClick?: () => void;
}

export function UploadOption(props: UploadOptionProps) {
	const { loading, title, icon, htmlFor, rounded, disabled, onClick } = props;
	const getRoundedCorners = () => {
		if (rounded === "bottom") return "rounded-b-lg";
		if (rounded === "top") return "rounded-t-lg";
		return "";
	};
	return (
		<label htmlFor={htmlFor} onClick={disabled ? undefined : onClick}>
			<div
				className={`bg-[#E3E3E3] items-center ${getRoundedCorners()} ${
					disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
				} h-[34px] lg:h-12 mb-[1px] lg:my-1 flex gap-2 text-left px-[14px] w-full`}>
				{icon}
				<p className="text-sm lg:text-lg">{title}</p>
				{loading && (
					<div className="ml-auto">
						<Spinner width={16} height={16} />
					</div>
				)}
			</div>
		</label>
	);
}

export function UploadImage(props: UploadProps) {
	const { updateDesignUploads, designUploads } =
		useContext(OrderDetailsContext);
	const [loading, handleChange] = useUpload((files, uploadedFiles) => {
		// update your design uploads as before
		updateDesignUploads([...files, ...designUploads]);

		// call onSelect with the first uploaded file (if provided)
		if (uploadedFiles && uploadedFiles.length > 0) {
			const u = uploadedFiles[0];
			props.onSelect?.({
				name: u.name,
				size: u.size,
				type: u.type,
				fileURL: u.uploadURL || "",
				file: u,
			});
		}

		// 3. close the UploadImage modal
		props.closeModal();
	});

	if (!props.open) return null;

	// remove unused useModal
	// const [] = useModal();

	return (
		<>
			<div
				className={`${
					props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
				} text-[#333333] fixed main-transition flex items-end lg:items-center sm:p-4 top-0 left-0 w-full h-full z-[2500]`}>
				<div className="bg-[#F0F0F0] flex-1 relative z-[1000] max-w-full sm:max-w-lg mx-auto p-4 py-6 mt-0 lg:mt-0">
					<p className="text-[#A8A8A8] text-base px-[14px] sm:text-lg">
						Upload Image
					</p>
					<input
						multiple
						onChange={(e) => handleChange(e.target.files)}
						type="file"
						accept="image/*,video/*"
						className="hidden"
						name="image-upload"
						id="image-upload"
					/>
					<div className="my-2">
						<UploadOption
							rounded="top"
							title={"From Gallery"}
							icon={
								<>
									<div className="flex items-center lg:hidden">
										<Image
											preview={false}
											height={20}
											width={20}
											className="lg:hidden"
											src="/icons/image-icon-2.png"
											alt="gallery-image"
										/>
									</div>
									<div className="items-center hidden lg:flex">
										<Image
											preview={false}
											width={28}
											height={28}
											className="hidden lg:block"
											src="/icons/image-icon-2.png"
											alt="gallery-image"
										/>
									</div>
								</>
							}
							loading={loading}
							htmlFor="image-upload"
						/>
						<UploadOption
							title={"From Google Drive"}
							icon={
								<div className="flex items-center">
									<div className="flex items-center lg:hidden">
										<Image
											preview={false}
											height={20}
											width={20}
											className="lg:hidden"
											src="/icons/google-drive.png"
											alt="google-drive image"
										/>
									</div>

									<div className="items-center hidden lg:flex">
										<Image
											preview={false}
											height={28}
											width={28}
											src="/icons/google-drive.png"
											alt="google-drive image"
										/>
									</div>
								</div>
							}
							loading={false}
							disabled
						/>
						<UploadOption
							title={"From DropBox"}
							icon={
								<>
									<div className="flex items-center lg:hidden">
										<Image
											preview={false}
											height={20}
											width={20}
											className="lg:hidden"
											src="/icons/dropbox.png"
											alt="dropbox-image"
										/>
									</div>

									<div className="items-center hidden lg:flex">
										<Image
											preview={false}
											height={28}
											width={28}
											src="/icons/dropbox.png"
											alt="dropbox-image"
										/>
									</div>
								</>
							}
							loading={false}
							disabled
						/>
					</div>
				</div>
				<div
					onClick={props.closeModal}
					className="absolute cursor-pointer top-0 left-0 w-full h-full bg-[#00000028] z-[999]"></div>
			</div>
		</>
	);
}

export function UploadChatAttachmentBrief(props: UploadAttachmentProps) {
	const { briefAttachment, setBriefAttachment } =
		useContext(OrderDetailsContext);

	// Local visibility state for the chooser (so we can hide it locally without
	// immediately unmounting the whole component).
	const [isChooserVisible, setIsChooserVisible] = useState<boolean>(props.open);
	useEffect(() => {
		// Sync local visibility with parent open flag
		setIsChooserVisible(props.open);
	}, [props.open]);

	// Local state to open the image modal (used for both options per your request)
	const [showImageModal, setShowImageModal] = useState(false);
	const [showAttachmentModal, setShowAttachmentModal] = useState(false);
	const [selectedAsset, setSelectedAsset] = useState<any>(null);

	// Image upload - will create brief attachments with the correct types for images/videos
	const [processingImage, handleImageUpload] = useUpload((_, uploadedFiles) => {
		if (!uploadedFiles) return;

		const uploadedBriefAttachments: BriefAttachment[] = uploadedFiles.map(
			(uploaded) => {
				const attachment: BriefAttachment = {
					fileSize: uploaded.size,
					type: getAttachmentType(uploaded.type),
					fileURL: uploaded.uploadURL || "",
					name: uploaded.name,
					extension: uploaded.extension,
				};
				return attachment;
			},
		);

		setBriefAttachment([...briefAttachment, ...uploadedBriefAttachments]);

		// hide the chooser UI (keep component mounted so AttachmentModal can show)
		setIsChooserVisible(false);

		// if this flow should also close the parent immediately, you can call:
		// props.closeModal();
	});

	// Document upload - keep as document type
	const [processingDocument, handleDocumentUpload] = useUpload(
		(_, uploadedFiles) => {
			if (!uploadedFiles) return;

			const uploadedBriefAttachments: BriefAttachment[] = uploadedFiles.map(
				(uploaded) => {
					const attachment: BriefAttachment = {
						fileSize: uploaded.size,
						type: "document",
						fileURL: uploaded.uploadURL || "",
						name: uploaded.name,
						extension: uploaded.extension,
					};
					return attachment;
				},
			);

			setBriefAttachment([...briefAttachment, ...uploadedBriefAttachments]);

			// hide chooser
			setIsChooserVisible(false);

			// keep previous behavior if you want the parent closed immediately:
			// props.closeModal();
		},
	);

	return (
		<>
			{/* Render the image modal; both buttons will open it */}
			<UploadImage
				open={showImageModal}
				closeModal={() => setShowImageModal(false)}
				uploads={[]} // pass whatever is appropriate for your app
				onSelect={(asset) => {
					// store picked file and open the send-attachment modal
					setSelectedAsset(asset);
					setShowAttachmentModal(true);

					// close the image modal UI
					setShowImageModal(false);

					// hide the chooser UI immediately so it's not visible behind AttachmentModal
					setIsChooserVisible(false);

					// do NOT call props.closeModal() here — we want this component mounted so
					// AttachmentModal can render. We'll call props.closeModal() when the
					// AttachmentModal is closed by the user (see the AttachmentModal close below).
				}}
			/>

			{showAttachmentModal && (
				<AttachmentModal
					// when AttachmentModal closes we:
					// 1) hide the attachment modal,
					// 2) ensure chooser is hidden,
					// 3) tell the parent to close (so component unmounts cleanly).
					closeModal={() => {
						setShowAttachmentModal(false);
						setIsChooserVisible(false);
						props.closeModal();
					}}
					asset={selectedAsset} // pass selected asset directly
				/>
			)}

			{/* chooser container: only render when visible (keeps it from being behind other modals) */}
			{isChooserVisible && (
				<div className="text-[#333333] fixed main-transition flex items-end lg:items-center sm:p-4 top-0 left-0 w-full h-full z-[2000]">
					<div className="bg-[#F0F0F0] 0 flex-1 relative z-[1000] max-w-full lg:max-w-lg lg:mx-auto sm:ml-14 p-4 py-6 mt-5">
						<p className="text-[#A8A8A8] text-base px-[14px] sm:text-lg">
							Attachment
						</p>

						{/* Hidden inputs if you ever want to use direct label -> file input */}
						<input
							multiple
							onChange={(e) => handleImageUpload(e.target.files)}
							type="file"
							accept="image/*,video/*"
							className="hidden"
							name="image-upload"
							id="image-brief-upload"
						/>
						<input
							multiple
							onChange={(e) => handleDocumentUpload(e.target.files)}
							type="file"
							accept=".pdf,.doc,.docx,.txt,application/*"
							className="hidden"
							name="image-upload"
							id="document-brief-upload"
						/>

						<div className="my-2">
							<div>
								<UploadOption
									rounded="top"
									title={"As Photo or Video"}
									icon={
										<>
											<div className="flex items-center lg:hidden">
												<Image
													preview={false}
													height={20}
													width={20}
													className="lg:hidden"
													src="/icons/image-icon-2.png"
													alt="gallery-image"
												/>
											</div>
											<div className="items-center hidden lg:flex">
												<Image
													preview={false}
													width={28}
													height={28}
													className="hidden lg:block"
													src="/icons/image-icon-2.png"
													alt="gallery-image"
												/>
											</div>
										</>
									}
									// Instead of wiring to a direct hidden input click, open the UploadImage modal:
									onClick={() => setShowImageModal(true)}
								/>
							</div>

							<div>
								<UploadOption
									title={"As Document"}
									icon={
										<>
											<div className="flex items-center lg:hidden">
												<Image
													preview={false}
													height={20}
													width={20}
													className="lg:hidden"
													src="/icons/documents.svg"
													alt="documents image"
												/>
											</div>
											<div className="items-center hidden lg:flex">
												<Image
													preview={false}
													width={28}
													height={28}
													className="hidden lg:block"
													src="/icons/documents.svg"
													alt="documents image"
												/>
											</div>
										</>
									}
									// open the same image modal per your request:
									onClick={() => setShowImageModal(true)}
								/>
							</div>
						</div>
					</div>
					<div
						onClick={() => {
							// clicking backdrop should close chooser (parent)
							setIsChooserVisible(false);
							props.closeModal();
						}}
						className="absolute cursor-pointer top-0 left-0 w-full h-full bg-[#00000028] z-[999]"></div>
				</div>
			)}
		</>
	);
}

// export function UploadPreference(props: UploadProps) {
// 	const { updateDesignPreference, designPreference } =
// 		useContext(OrderDetailsContext);
// 	const [loading, handleChange] = useUpload((files) => {
// 		updateDesignPreference([...files, ...designPreference]);
// 		props.closeModal();
// 	});
// 	return (
// 		<div
// 			className={`${
// 				props.open ? "-translate-y-[-0%]" : "-translate-y-[-100%]"
// 			} text-[#333333] fixed main-transition flex items-end sm:items-center sm:p-4 top-0 left-0 w-full h-full z-[2000]`}>
// 			<div className="bg-[#F0F0F0] 0 flex-1 relative z-[1000] max-w-lg sm:ml-14 p-4 py-6 lg:mx-auto">
// 				<p className="text-gray-400">Upload Preference</p>
// 				<input
// 					multiple
// 					onChange={(e) => handleChange(e.target.files)}
// 					type="file"
// 					className="hidden"
// 					name="image-preference"
// 					id="image-preference"
// 				/>
// 				<div className="my-2">
// 					<UploadOption
// 						rounded="top"
// 						title={"From Gallery"}
// 						icon={
// 							<>
// 								<div className="flex items-center lg:hidden">
// 									<Image
// 										preview={false}
// 										height={20}
// 										width={20}
// 										className="lg:hidden"
// 										src="/icons/image-icon-2.png"
// 										alt="gallery-image"
// 									/>
// 								</div>
// 								<div className="items-center hidden lg:flex">
// 									<Image
// 										preview={false}
// 										width={28}
// 										height={28}
// 										className="hidden lg:block"
// 										src="/icons/image-icon-2.png"
// 										alt="gallery-image"
// 									/>
// 								</div>
// 							</>
// 						}
// 						loading={loading}
// 						htmlFor="image-preference"
// 					/>
// 					<UploadOption
// 						title={"From Google Drive"}
// 						icon={
// 							<div className="flex items-center">
// 								<div className="flex items-center lg:hidden">
// 									<Image
// 										preview={false}
// 										height={20}
// 										width={20}
// 										className="lg:hidden"
// 										src="/icons/google-drive.png"
// 										alt="google-drive image"
// 									/>
// 								</div>

// 								<div className="items-center hidden lg:flex">
// 									<Image
// 										preview={false}
// 										height={28}
// 										width={28}
// 										src="/icons/google-drive.png"
// 										alt="google-drive image"
// 									/>
// 								</div>
// 							</div>
// 						}
// 						loading={false}
// 						disabled
// 					/>
// 					<UploadOption
// 						title={"From DropBox"}
// 						icon={
// 							<>
// 								<div className="flex items-center lg:hidden">
// 									<Image
// 										preview={false}
// 										height={20}
// 										width={20}
// 										className="lg:hidden"
// 										src="/icons/dropbox.png"
// 										alt="dropbox-image"
// 									/>
// 								</div>

// 								<div className="items-center hidden lg:flex">
// 									<Image
// 										preview={false}
// 										height={28}
// 										width={28}
// 										src="/icons/dropbox.png"
// 										alt="dropbox-image"
// 									/>
// 								</div>
// 							</>
// 						}
// 						loading={false}
// 						disabled
// 					/>
// 					<UploadOption
// 						title={"From Favorites"}
// 						icon={
// 							<>
// 								<div className="flex items-center lg:hidden">
// 									<StarIcon width={20} height={20} />
// 								</div>

// 								<div className="items-center hidden lg:flex">
// 									<StarIcon width={28} height={28} />
// 								</div>
// 							</>
// 						}
// 						loading={false}
// 						disabled
// 					/>
// 				</div>
// 			</div>
// 			<div
// 				onClick={props.closeModal}
// 				className="absolute cursor-pointer top-0 left-0 w-full h-full bg-[#00000028] z-[999]"></div>
// 		</div>
// 	);
// }
