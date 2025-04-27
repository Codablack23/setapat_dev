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
			} overflow-y-auto left-0 fixed w-full h-full pt-[80px] lg:pt-[100px] top-0 z-[900] ${bg}`}>
			<div className="main-container">
				<BackHeader2 title={title || "Design Samples"} action={closeModal} />
			</div>
			<div className="pl-[14px] lg:pl-0 pr-[7px] lg:pr-0">{children}</div>
			<Footer />
		</div>
	);
}
