/** @format */

import { getformattedRecordingTime } from "@/utils/helpers";
import { useEffect, useMemo, useRef, useState } from "react";
import { BriefAttachmentItemProps } from "../../interfaces";
import AudioBars from "./AudioBars";
import DeleteAttachmentButton from "./DeleteAttachment";

export default function AudioBrief(props: BriefAttachmentItemProps) {
	// State for handling audio playback, progress, and wave length
	const [waveLength, setWaveLength] = useState(100);
	const [currentTime, setCurrentTime] = useState<number>(0);
	const [isPlaying, setIsPlaying] = useState(false);
	const { item } = props;

	// Refs to handle audio element and wave container
	const audioRef = useRef<HTMLAudioElement>(null);
	const barContainerRef = useRef<HTMLDivElement>(null);

	// Handle play/pause of the audio
	const handlePlay = () => {
		const audio = audioRef.current;
		if (!audio) return;

		// If audio is paused, play it; if playing, pause it
		if (audio.paused) {
			audio.play();
			setIsPlaying(true);
		} else {
			audio.pause();
			setIsPlaying(false);
		}
	};

	// Update current time of the audio as it plays
	const handleTimeUpdate = () => {
		const audio = audioRef.current;
		if (audio) {
			// Update the current time in milliseconds
			setCurrentTime(audio.currentTime * 1000); 
		}
	};

	// Reset audio playback when it ends
	const handleEnded = () => {
		// Set playing state to false and reset current time
		setIsPlaying(false);
		setCurrentTime(0);
	};

	// Handle resizing of the container (adjust the wave length display)
	useEffect(() => {
		// Resize function that updates the wave length based on container width
		const handleResize = () => {
			setWaveLength(barContainerRef.current?.offsetWidth || 100);
		};

		// Set initial wave length and add event listener for window resize
		handleResize();
		window.addEventListener("resize", handleResize);

		// Cleanup event listener on component unmount
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	// Format the current time into minutes and seconds for display
	const { minutes, seconds } = getformattedRecordingTime(currentTime);

	// Calculate how much of the audio has been played, as a percentage
	const playPercent = item.audioLength
		? (currentTime / item.audioLength) * 100
		: 0;

	return (
		<div className="p-2 gap-4 h-[74px] my-[7px] bg-black rounded-md">
			<div className="min-h-[36px] flex items-center gap-2">
				{/* Play/Pause button */}
				<button
					onClick={handlePlay}
					className="items-center justify-center w-6 h-9">
					{/* If audio is playing, show pause icon; if paused, show play icon */}
					{isPlaying ? (
						<i className="bi bi-pause-fill text-xl text-[#A8A8A8]" />
					) : (
						<i className="bi bi-play-fill text-xl text-[#A8A8A8]" />
					)}
				</button>

				<div className="flex-1">
					{/* Audio progress bar */}
					<div
						ref={barContainerRef}
						className="bg-[#A8A8A8] overflow-x-hidden relative h-[36px]">
						{/* Background wave bars */}
						<AudioBars waveLength={waveLength} />
						{/* Filled wave bar representing current play progress */}
						<AudioBars waveLength={waveLength} filled playPercent={playPercent} />
					</div>
					{/* Audio element to manage playback */}
					<audio
						ref={audioRef}
						src={item.fileURL}
						onTimeUpdate={handleTimeUpdate} // Update time on each time update
						onEnded={handleEnded} // Reset on audio end
					/>
				</div>

				{/* Delete button for the audio attachment */}
				{!props.hideClose && <DeleteAttachmentButton id={props.id} />}
			</div>

			{/* Display the current time of the audio (minutes:seconds) */}
			<p className="text-white text-[10px] font-light md:text-lg">
				{minutes}:{seconds}
			</p>
		</div>
	);
}
