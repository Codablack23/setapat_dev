/** @format */

import { useEffect, useRef, useContext, useState } from "react";
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import AddAttachmentBrief from "./AddAttachmentBrief";
import AddAudioBrief from "./AddAudioBrief";
import BriefAttachmentItem from "./BriefAttachmentItem";
import SendIcon from "@/app/icons/send";
import { useAudioRecord } from "@/hooks/useAudioRecord";
import { getformattedRecordingTime } from "@/utils/helpers";
import { BriefAttachment } from "../../interfaces";
import { v4 } from "uuid";

interface Props {
	readOnly?: boolean;
}

export default function DesignBriefForm(props: Props) {
	const { readOnly } = props;

	// Audio recording hook
	const hookData = useAudioRecord();
	const { isRecording } = hookData;

	// Input text and recording state
	const [text, setText] = useState("");
	const [recordingTime, setRecordingTime] = useState(0); // Timer for UI display
	const [audioLength, setAudioLength] = useState(0);     // Final duration in ms

	// Shared context for managing brief text and attachments
	const {
		designBrief,
		setDesignBrief,
		briefAttachment,
		setBriefAttachment,
	} = useContext(OrderDetailsContext);

	// Refs for auto-resizing textarea and styling wrapper
	const inputRef = useRef<HTMLTextAreaElement>(null);
	const ref = useRef<HTMLDivElement>(null);

	/**
	 * Stops the audio recording and attaches it to the brief.
	 */
	const stopRecord = async () => {
		const audio = await hookData.stop();

		if (!audio) return;

		const briefAttachmentData: BriefAttachment = {
			fileURL: URL.createObjectURL(audio),
			fileSize: audio.size,
			audioLength,
			name: "",
			type: "audio",
		};

		setBriefAttachment([...briefAttachment, briefAttachmentData]);
	};

	/**
	 * Auto-resize the textarea height based on input text.
	 */
	useEffect(() => {
		if (inputRef.current) {
			inputRef.current.style.height = "auto";
			const scrollHeight = inputRef.current.scrollHeight;
			inputRef.current.style.height = `${scrollHeight}px`;

			// Adjust container layout based on textarea height
			if (scrollHeight > 40) {
				ref.current?.classList.remove("flex");
			} else {
				ref.current?.classList.add("flex");
			}
		}
	}, [text]);

	/**
	 * Adds the current input text to the design brief.
	 */
	const addBrief = () => {
		setDesignBrief(`${designBrief} ${text}`);
		setText("");
	};

	/**
	 * Updates recording timer every second while recording.
	 * Cleans up on stop.
	 */
	useEffect(() => {
		if (isRecording) {
			const interval = setInterval(() => {
				setRecordingTime((prev) => prev + 1000);
			}, 1000);
			return () => clearInterval(interval);
		}
		// Reset timer when not recording
		setAudioLength(0);
		setRecordingTime(0);
	}, [isRecording]);

	const { minutes: recordingMinutes, seconds: recordingSeconds } =
		getformattedRecordingTime(recordingTime);

	return (
		<>
			{/* Section Title */}
			<div className="text-gray-400 sm:mb-2">
				<p className="text-base sm:text-3xl">Design Brief</p>
			</div>

			{/* Description for user instructions */}
			{!readOnly && (
				<div className="text-sm leading-5 sm:text-lg my-1 sm:my-4 font-[400]">
					<p>
						Provide the complete details, description of the design you want.
						Add elements and pick design samples as needed.
					</p>
				</div>
			)}

			<div className="bg-[#F0F0F0] rounded-t-md px-4">
				{/* Attachment preview (mobile first) */}
				<div className="max-h-[300px] overflow-y-auto lg:hidden">
					{briefAttachment.map((attachment, id) => (
						<BriefAttachmentItem id={id} item={attachment} key={v4()} />
					))}
				</div>

				{/* Display design brief text */}
				{designBrief && (
					<p className="pt-4 text-xs md:text-lg">{designBrief}</p>
				)}

				{/* Attachment preview (desktop) */}
				<div className="max-h-[300px] overflow-y-auto hidden lg:block">
					{briefAttachment.map((attachment, id) => (
						<BriefAttachmentItem id={id} item={attachment} key={v4()} />
					))}
				</div>

				{/* Input section */}
				{!readOnly && (
					<div
						ref={ref}
						className="bg-[#F0F0F0] placeholder:relative w-full flex items-center rounded-md"
					>
						{/* Textarea or recording timer */}
						{!isRecording ? (
							<textarea
								readOnly={readOnly}
								ref={inputRef}
								style={{
									outline: "none",
									wordBreak: "break-word",
									textWrap: "wrap",
								}}
								onChange={(e) => setText(e.target.value)}
								rows={1}
								value={text}
								placeholder="Add Text..."
								className="placeholder:text-gray-500 text-xs text-black font-normal sm:text-base bg-[#F0F0F0] rounded-md pt-2 resize-none w-full"
							/>
						) : (
							<div className="flex-1">
								<p>
									{recordingMinutes}:{recordingSeconds}
								</p>
							</div>
						)}

						{/* Controls: Attachments or Send */}
						{text.length < 1 ? (
							<div className="flex justify-end items-center h-12">
								{!isRecording && <AddAttachmentBrief />}
								<AddAudioBrief
									isRecording={hookData.isRecording}
									start={hookData.start}
									stop={stopRecord}
								/>
							</div>
						) : (
							<div className="flex items-center justify-end">
								<button
									onClick={addBrief}
									className="h-12 w-9 ml-auto inline-flex items-center justify-center"
								>
									<SendIcon width={24} height={24} />
								</button>
							</div>
						)}
					</div>
				)}
			</div>
		</>
	);
}
