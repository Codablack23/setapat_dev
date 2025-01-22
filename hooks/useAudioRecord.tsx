import { AudioRecorder } from "@/services/AudioRecord";
import { useMemo, useState } from "react";


export function useAudioRecord(){
    const [isRecording,setIsRecording] = useState(false);

    const audioRecorder = useMemo(()=>new AudioRecorder(),[])

    const start = async() => {
        setIsRecording(true);
        await audioRecorder.start()
    }
    const stop = async()=>{
        setIsRecording(false);
        const data = await audioRecorder.stop()
        return data
    }
    const cancel = ()=>{}

    return{
        isRecording,
        start,
        stop,
        cancel
    }
}