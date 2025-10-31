/** @format */

import { ReactNode, useEffect, useState } from "react";

interface CustomCopiedAlertProps {
	message?: ReactNode;
	closeAlert: () => void;
}

export function CustomCopiedAlert(props: CustomCopiedAlertProps) {
	const [show, setShow] = useState(false);

	useEffect(() => {
		setShow(true); // Trigger entry animation

		const timeout = setTimeout(() => {
			setShow(false); // Trigger exit animation
			setTimeout(() => props.closeAlert(), 500); // Wait for animation to finish
		}, 3000);

		return () => clearTimeout(timeout);
	}, [props.closeAlert]);

	return (
		<div className="fixed -inset-x-2 z-50 flex justify-center px-4 pointer-events-none top-[80px]">
			<div
				className={`transform transition-all shadow-lg duration-500 ease-out ${
					show ? "translate-y-0 opacity-100" : "translate-y-[80vh] opacity-0"
				} bg-white card-inner-2 flex-1 relative z-50 justify-center text-center inline-flex max-w-[426px] items-center rounded-lg h-8 lg:h-11 pointer-events-auto`}>
				<p className="text-sm font-normal text-center lg:text-base">
					{props.message ?? <span>Order number copied!</span>}
				</p>
				{/* <div className="absolute card-inner-2 -z-50 -top-2 left-6 w-5 h-5 bg-[#ffffffd3] rounded-br-lg rotate-45"></div> */}
			</div>
		</div>
	);
}
