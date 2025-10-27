/** @format */

"use client";

import Footer from "../../Footer";
import { BackHeader2 } from "./BackHeader";

interface SetpatModalProps {
	theme?: string;
	title?: React.ReactNode;
	children: React.ReactNode;
	isOpen: boolean;
	closeModal?: () => any;
}
export default function SetapatModal({
	closeModal,
	isOpen,
	children,
	theme,
	title,
}: SetpatModalProps) {
	const bg = theme
		? theme === "light"
			? "bg-white"
			: "modal-dark"
		: "modal-dark";
	return (
		<div
			className={`modal ${
				isOpen ? "" : "hidden"
			} overflow-y-auto px-[14px] lg:px-0 left-0 fixed w-full h-full pt-[80px] lg:pt-[100px] top-0 z-[900] ${bg}`}>
			<div className="main-container">
				<BackHeader2 title={title || "Design Samples"} action={closeModal} />
			</div>
			<div>{children}</div>
			<Footer />
		</div>
	);
}
