import { v4 } from "uuid";
import { BarsProps } from "../../interfaces";

export default function AudioBars(props: BarsProps) {
	// Calculate the number of bars to display, adjusting the wave length
	const waveLength = props.waveLength ? Math.ceil(props.waveLength / 20) : 100;

	// Determine the play percent, 100% if not filled, or use playPercent if filled
	const percent = props.filled ? (props.playPercent || 0) : 100;

	return (
		// Wrapper for the audio progress bars with dynamic width and smooth transition
		<div
			style={{ width: `${percent}%`, transition: "all ease 0.8s" }}
			className="bg-black z-10 absolute h-full flex overflow-hidden gap-[1px] items-center"
		>
			{/* Render each bar */}
			{new Array(waveLength + 1).fill("").map(() => {
				// Generate a unique key for each bar using uuid
				const key = v4();

				// If the bars are filled (i.e., during playback), render filled bars
				if (props.filled) {
					return (
						<div
							className="flex items-center w-6 h-6 justify-center cursor-pointer gap-[1px]"
							key={key}
						>
							{/* Five segments for each bar with varying heights */}
							<div className="h-3 w-[3px] bg-primary"></div>
							<div className="h-4 w-[3px] bg-primary"></div>
							<div className="h-6 w-[3px] bg-primary"></div>
							<div className="h-4 w-[3px] bg-primary"></div>
							<div className="h-3 w-[3px] bg-primary"></div>
						</div>
					);
				}

				// Otherwise, render non-filled (inactive) bars
				return (
					<div
						className="flex items-center w-6 h-6 justify-center cursor-pointer gap-[1px]"
						key={key}
					>
						{/* Same bar structure but with a different color and rounded edges */}
						<div className="h-3 w-[3px] rounded-md bg-[#a8a8a8]"></div>
						<div className="h-4 w-[3px] rounded-md bg-[#a8a8a8]"></div>
						<div className="h-6 w-[3px] rounded-md bg-[#a8a8a8]"></div>
						<div className="h-4 w-[3px] rounded-md bg-[#a8a8a8]"></div>
						<div className="h-3 w-[3px] rounded-md bg-[#a8a8a8]"></div>
					</div>
				);
			})}
		</div>
	);
}
