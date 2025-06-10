/** @format */

"use client";
import MicIcon2 from "@/app/icons/mic-2";

interface Props {
	isRecording: boolean;
	start: () => Promise<void>;
	stop: () => Promise<void>;
}

export default function RecordButton(props: Props) {
	const { isRecording, start, stop } = props;

	if (isRecording) {
		return (
			<button
				type="button"
				disabled
				onClick={stop}
				className="flex items-center justify-center w-8 h-8 bg-red-600 rounded-full disabled:cursor-not-allowed">
				<MicIcon2
					width={24}
					className="md:hidden"
					fillColor={"#a8a8a8"}
					height={24}
				/>
				<MicIcon2
					className="hidden md:inline-block"
					fillColor={"#a8a8a8"}
					height={28}
					width={28}
				/>
			</button>
		);
	}
	return (
		<button
			onClick={start}
			disabled
			type="button"
			className="flex items-center justify-center w-8 h-8 rounded-full disabled:cursor-not-allowed">
			<MicIcon2  
			 	fillColor={"#a8a8a8"} 
				className="md:hidden" 
				height={22}
				width={22} 
			/>
			<MicIcon2 
				fillColor={"#a8a8a8"}
				className="hidden md:inline-block" 
				height={28} 
				width={28} 
			/>
		</button>
	);
}
