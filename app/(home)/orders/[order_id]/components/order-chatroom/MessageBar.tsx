/** @format */

import { ChatContext } from "@/app/contexts/ChatContext";
import SendIcon from "@/app/icons/send";
import { useAttachment } from "@/lib/hooks";
import {
  FormEventHandler,
  useContext,
  useEffect,
  useRef,
  useState,
  KeyboardEvent,
} from "react";
import { AttachmentButton, AttachmentModal } from "./AddAttachment";
import RecordButton from "../RecordButton";
import { useAudioRecord } from "@/hooks/useAudioRecord";
import { getformattedRecordingTime } from "@/utils/helpers";

function useRecording() {
  const hookData = useAudioRecord();
  const { isRecording } = hookData;
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioLength, setAudioLength] = useState(0);

  const stopRecord = async () => {
    const audio = await hookData.stop();
  };

  useEffect(() => {
    if (isRecording) {
      const interval = setInterval(() => {
        setRecordingTime((prev) => prev + 1000);
      }, 1000);
      setAudioLength(recordingTime);
      return () => clearInterval(interval);
    }
    return () => setRecordingTime(0);
  }, [isRecording, recordingTime]);

  const { minutes: recordingMinutes, seconds: recordingSeconds } =
    getformattedRecordingTime(recordingTime);

  return {
    hookData,
    stopRecord,
    recordingMinutes,
    recordingSeconds,
    audioLength,
  };
}

export default function MessageBar() {
  const { hookData, stopRecord, recordingMinutes, recordingSeconds } =
    useRecording();
  const { message, setMessage, sendMessage } = useContext(ChatContext);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage({ content: message });
      setMessage("");
    }
  };

  const onSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    handleSendMessage();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const scrollHeight = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollHeight, 150)}px`;
    }
  }, [message]);

  return (
    <>
      <form onSubmit={onSubmit} className="w-full left-0">
        <div className="flex rounded-[7px] items-center bg-[#F0F0F0] gap-3 min-h-[48px] px-[14px] lg:min-h-[70px] lg:rounded-sm py-2">
          {!hookData.isRecording ? (
            <div className="flex-[2] flex items-center">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={1}
                className="bg-transparent w-full outline-0 border-none placeholder:text-[#A8A8A8] text-base resize-none overflow-y-auto py-1"
                placeholder="Type your message here"
                style={{ maxHeight: "150px", outline: "none", border: "none" }}
              />
            </div>
          ) : (
            <div className="flex-1">
              <p>
                {recordingMinutes}:{recordingSeconds}
              </p>
            </div>
          )}
          <div className="flex items-center justify-end gap-2 self-end mb-1 lg:mb-3">
            {message.length > 0 ? (
              <button
                type="submit"
                disabled={message.trim().length === 0}
                className="disabled:opacity-50"
              >
                <SendIcon
                  className="hidden md:inline-block"
                  height={26}
                  width={26}
                />
                <SendIcon className="md:hidden" height={24} width={20} />
              </button>
            ) : (
              <>
                {!hookData.isRecording && <AttachmentButton />}
                <RecordButton {...hookData} stop={stopRecord} />
              </>
            )}
          </div>
        </div>
      </form>
    </>
  );
}
