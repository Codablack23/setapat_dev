type StopRecordHandler = (audio: Blob) => void;

export class AudioRecorder {
	private mediaRecorder: MediaRecorder | null = null; // Reference to MediaRecorder
	private stream: MediaStream | null = null; // User's audio stream
	private audioBlobs: Blob[] = []; // Collected audio chunks during recording

	// Initialize media stream and MediaRecorder
	private async init() {
		try {
			// Request microphone access
			this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });

			// Create MediaRecorder instance using the stream
			this.mediaRecorder = new MediaRecorder(this.stream);
		} catch (error) {
			// Return error message if permission denied or any other issue occurs
			return (error as Error).message;
		}
	}

	// Start recording audio
	async start() {
		// Initialize recording components (stream + recorder)
		await this.init();

		// Clear previous recordings (if any)
		this.audioBlobs = [];

		if (this.mediaRecorder !== null) {
			// Start recording
			this.mediaRecorder.start();

			// Collect audio data chunks into audioBlobs array
			this.mediaRecorder.addEventListener("dataavailable", (event: BlobEvent) => {
				this.audioBlobs.push(event.data);
			});
		}
	}

	// Stop recording and return the audio Blob
	async stop() {
		return new Promise<Blob>((resolve, reject) => {
			// Proceed only if recorder is active and currently recording
			if (this.mediaRecorder !== null && this.mediaRecorder.state === "recording") {
				// On stopping the recording, combine all collected chunks
				this.mediaRecorder.onstop = () => {
					const audio = new Blob(this.audioBlobs, {
						type: "audio/webm; codecs=opus", // A widely supported format
					});

					// Clean up resources
					this.audioBlobs = []; // Clear current session's audio data
					this.mediaRecorder = null;

					// Stop all audio tracks to release microphone
					this.stream?.getTracks().forEach((track) => track.stop());

					// Return the final audio Blob
					resolve(audio);
				};

				// Trigger stop event
				this.mediaRecorder.stop();
			} else {
				// Handle edge case where stop is called without an active recording
				reject(new Error("No active recording to stop."));
			}
		});
	}
}
