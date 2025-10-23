/** @format */
"use client";
import Image from "next/image";
import React from "react";

interface CustomButtonProps {
	children: React.ReactNode;
	className?: string;
	href?: string;
	newTab?: boolean;
}

export default function CustomButton(props: CustomButtonProps) {
	const { children, className, href, newTab } = props;

	const openLink = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		if (!href) return;

		if (newTab) {
			window.open(href, "_blank", "noopener,noreferrer");
		} else {
			window.location.href = href;
		}
	};
	return (
		<>
			<div className={`${className} lg:pt-[14px] lg:w-full`}>
				{href && (
					<button
						className="bg-primary hover:shadow-md border border-primary hover:border-setapat-black hover:bg-white rounded-md text-center font-normal h-12 lg:h-[51px] w-full text-base lg:text-[18px] flex items-center justify-center gap-3"
						onClick={openLink}>
						{children}{" "}
						<span>
							{" "}
							<Image
								src={"/whatsapp.svg"}
								alt="youtube icon"
								width={24}
								height={24}
							/>{" "}
						</span>
					</button>
				)}
			</div>
		</>
	);
}
