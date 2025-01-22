import { useEffect, useRef, useContext, useState } from 'react';
import { OrderDetailsContext } from "../../context/OrderDetailsContext";
import AddAttachmentBrief from "./AddAttachmentBrief";
import AddAudioBrief from "./AddAudioBrief";
import BriefAttachmentItem from './BriefAttachmentItem';
import SendIcon from '@/app/icons/send';
import { useAudioRecord } from '@/hooks/useAudioRecord';
import Firebase from '@/services/Firebase';
import { getformattedRecordingTime } from '@/utils/helpers';
import { BriefAttachment } from '../../interfaces';
import { v4 } from 'uuid';

interface Props{
    readOnly?: boolean
}

export default function DesignBriefForm(props:Props) {
    const hookData = useAudioRecord()
    const {isRecording} = hookData
    const [text,setText] = useState("")
    const [recordingTime,setRecordingTime] = useState(0)
    const [audioLength,setAudioLength] = useState(0)
    const { readOnly } = props
    const {designBrief,setDesignBrief,briefAttachment,setBriefAttachment} = useContext(OrderDetailsContext)
    const inputRef = useRef<HTMLTextAreaElement>(null)
    const ref = useRef<HTMLDivElement>(null)

    const stopRecord = async()=>{
        const audio = await hookData.stop()

        const briefAttachmentData:BriefAttachment = {
            fileURL:URL.createObjectURL(audio),
            fileSize:audio.size,
            audioLength,
            name:"",
            type:"audio"
        }
        // const audioURL = await Firebase.uploadFiles(audio)
        setBriefAttachment([...briefAttachment,briefAttachmentData])

        // if(audioURL){
        //     console.log(audioURL)
        // }
    }

    useEffect(() => {
        if(inputRef.current){
            inputRef.current.style.height = "auto"
            const scrollHeight = inputRef.current.scrollHeight
            inputRef.current.style.height = `${scrollHeight}px`
            if(scrollHeight > 40){
                ref.current?.classList.remove("flex")
            }else{
                ref.current?.classList.add("flex")
            }
        }
    },[text])

    const addBrief = ()=>{
        setDesignBrief(`${designBrief} ${text}`)
        setText("")
    }

    useEffect(() => {
        if(isRecording){
            const interval = setInterval(() => {
                setRecordingTime(prev=>prev + 1000)
            },1000)
            setAudioLength(recordingTime)
            return ()=> clearInterval(interval)
        }
        return ()=> setRecordingTime(0)
    },[isRecording,recordingTime])

    const {minutes:recordingMinutes,seconds:recordingSeconds} = getformattedRecordingTime(recordingTime)

    return (
      <>
            <div className="text-gray-400 sm:mb-2">
                <p className="text-base sm:text-3xl">Design Brief</p>
            </div>
            {!readOnly && (
                <div className="text-sm leading-5 sm:text-lg my-1 sm:my-4 font-normal sm:font-medium">
                    <p>Provide the complete details, description of the
                        design you want. Add elements and pick design
                        samples as needed.
                    </p>
                </div>
            )}
            <div className="bg-[#F0F0F0] rounded-t-md px-4">
                {designBrief && <p className="pt-4 text-xs md:text-lg">{designBrief}</p>}
                <div className="max-h-[300px] overflow-y-auto">
                    {
                        briefAttachment.map((attachment,id)=>{
                            return <BriefAttachmentItem id={id} item={attachment} key={v4()}/>
                        })
                    }
                </div>
                {
                    !readOnly && (
                        <div ref={ref} className="bg-[#F0F0F0] placeholder:relative w-full flex items-center rounded-md  ">
                    {!isRecording
                        ?<textarea
                            readOnly={readOnly}
                            ref={inputRef}
                            style={{outline:"none"}}
                            onChange={(e)=>setText(e.target.value)}
                            rows={1}
                            value={text}
                            placeholder="Add Text..."
                            className= "placeholder:text-gray-500 text-xs text-black font-normal sm:text-base bg-[#F0F0F0] rounded-md pt-2 resize-none w-full"
                            />
                        :<div className="flex-1">
                            <p>{recordingMinutes}:{recordingSeconds}</p>
                        </div>
                    }
                    {text.length < 1 ?
                        (
                            <div className="flex justify-end items-center h-12">
                                {!isRecording && <AddAttachmentBrief/>}
                                <AddAudioBrief
                                    isRecording={hookData.isRecording}
                                    start={hookData.start}
                                    stop={stopRecord}
                                />
                            </div>
                        )
                        : (
                            <div className="flex items-center justify-end">
                                <button onClick={addBrief} className="h-12 w-9 ml-auto inline-flex items-center justify-center">
                                    <SendIcon
                                        width={24}
                                        height={24}
                                    />
                                </button>
                            </div>
                        )
                    }
                </div>
                    )
                }
            </div>
    </>
    )
}