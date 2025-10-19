/** @format */

"use client";
import AttachmentPin from "@/app/icons/file-attachment";
import { useState } from "react";
import { UploadAttachmentBrief } from "./UploadFiles";


export default function AddAttachmentBrief() {
	const [open, setOpen] = useState(false);

	const openModal = () => setOpen(true);
	const closeModal = () => setOpen(false);

	return (
		<>
			<UploadAttachmentBrief open={open} closeModal={closeModal} />
			<button
				onClick={openModal}
				className="h-12 w-9 inline-flex items-center justify-center">
				<AttachmentPin className="hidden lg:block" width={24} height={24} />
				<AttachmentPin className="lg:hidden" width={22} height={24} />
			</button>

			
		</>
	);
}
