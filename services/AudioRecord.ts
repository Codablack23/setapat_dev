type StartRecordHandler = () => void;
type StopRecordHandler = (audio:Blob) => void;

export class AudioRecorder {
    private mediaRecorder:MediaRecorder | null = null;
    private stream:MediaStream | null = null;
    private audioBlobs:Blob [] = [];
    private async init(){
        try {
            const stream = await navigator.mediaDevices.getUserMedia({audio:true})
            this.stream = stream;
            const mediaRecorder = new MediaRecorder(stream)
            this.mediaRecorder = mediaRecorder
        } catch (error) {
            return (error as Error).message
        }
    }
    async start(){
        await this.init();
        if(this.mediaRecorder !== null){
            this.mediaRecorder.start()
            this.mediaRecorder.addEventListener("dataavailable", (event:BlobEvent)=>{
                this.audioBlobs.push(event.data)
            })
        }
    }
    async stop(){
        return new Promise((resolve:StopRecordHandler,reject)=>{
            if(this.mediaRecorder !== null && this.mediaRecorder.state === "recording" ){
                let mimeType = this.mediaRecorder.mimeType
                this.mediaRecorder.onstop = ()=>{
                    const audio = new Blob(this.audioBlobs, { type: "audio/mpeg; codecs=opus" })
                    this.mediaRecorder = null;
                    this.stream?.getAudioTracks().forEach(track => {
                        track.stop()
                    })
                    resolve(audio)
                }
                this.mediaRecorder?.stop()
            }
        })
    }
}