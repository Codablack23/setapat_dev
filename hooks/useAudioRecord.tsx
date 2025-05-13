import { useMemo, useRef, useState } from "react";
import { AudioRecorder } from "@/services/AudioRecord";

/**
 * Custom React hook to handle audio recording logic using the AudioRecorder class.
 * Returns recording state and control functions to start, stop, and cancel recording.
 */
export function useAudioRecord() {
  const [isRecording, setIsRecording] = useState(false); // UI state to reflect if recording is active

  // UseRef instead of useMemo for mutable instance (avoids unnecessary re-instantiations on re-renders)
  const audioRecorderRef = useRef<AudioRecorder | null>(null);

  // Initialize the recorder only once
  if (!audioRecorderRef.current) {
    audioRecorderRef.current = new AudioRecorder();
  }

  /**
   * Starts the audio recording process.
   */
  const start = async () => {
    try {
      setIsRecording(true);
      await audioRecorderRef.current?.start();
    } catch (error) {
      console.error("Failed to start recording:", error);
      setIsRecording(false);
    }
  };

  /**
   * Stops the recording and returns the recorded audio blob.
   */
  const stop = async () => {
    setIsRecording(false);
    try {
      const data = await audioRecorderRef.current?.stop();
      return data;
    } catch (error) {
      console.error("Failed to stop recording:", error);
    }
  };

  /**
   * Cancels the recording (optional placeholder – can be extended to clean up if needed).
   */
  const cancel = () => {
    // Future implementation could stop the stream without returning the blob
    if (isRecording) {
      audioRecorderRef.current?.stop(); // Stop and ignore result
      setIsRecording(false);
    }
  };

  return {
    isRecording,
    start,
    stop,
    cancel,
  };
}
