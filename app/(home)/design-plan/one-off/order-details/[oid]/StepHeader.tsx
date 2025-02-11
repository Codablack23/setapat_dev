/** @format */

"use client";
import { useContext } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";

const steps = [
	{ step: 1, title: "Order Details" },
	{ step: 2, title: "Order Review" },
	{ step: 3, title: "Payment" },
	{ step: 4, title: "Confirmation" },
];

export default function StepHeader() {
	const {
		goToStep,
		step: currentStep,
		completedStep,
	} = useContext(OrderDetailsContext);
	return (
		<div className="flex h-14 sm:h-[72px] items-center justify-center  sm:gap-2 max-w-xl mx-auto">
			{steps.map((step) => (
				<div className="text-center flex-1" key={step.step}>
					<div
						onClick={() => goToStep(step.step)}
						className={`relative cursor-pointer h-6 w-6 sm:w-8 mx-auto sm:h-8 ${
							currentStep === step.step || completedStep.includes(step.step)
								? "bg-[#333333]"
								: "bg-[#A8A8A8]"
						} rounded-full flex justify-center text-white text-[10px] sm:text-sm items-center text-center`}>
						{step.step}
					</div>
					<div>
						<p
							className={`text-[10px] leading-3 sm:text-sm ${
								currentStep === step.step || completedStep.includes(step.step)
									? "text-black"
									: "text-[#A8A8A8]"
							}1 sm:font-semibold`}>
							{step.title}
						</p>
					</div>
				</div>
			))}
		</div>
	);
}
