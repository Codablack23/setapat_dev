"use client";

import { createContext, ReactNode, useEffect, useState } from "react";

interface DownloadsContextSchema{
    downloadedFiles:string[],
    addDownloadedFiles:(fileUrl:string)=>void;
}

interface DownloadsContextProviderProps {
    children:ReactNode
}

export const DownloadContext = createContext<DownloadsContextSchema>({
    downloadedFiles: [],
    addDownloadedFiles:(fileUrl:string)=>{}
})

export default function DownloadsContextProvider(props:DownloadsContextProviderProps){

    const [downloadedFiles, setDownloadedFiles] = useState<string[]>([])

    useEffect(()=>{
        const downloads = localStorage.getItem("downloads")
        if (downloads){
            setDownloadedFiles(JSON.parse(downloads))
        }
    },[])

    const addDownloadedFiles = (fileURL:string)=>{
        setDownloadedFiles(prev=>{
            if(prev.includes(fileURL)) return prev;
            localStorage.setItem("downloads", JSON.stringify([...prev,fileURL]))
            return [...prev,fileURL]
        })
    }

    return (
        <DownloadContext.Provider value={{downloadedFiles,addDownloadedFiles}}>
        {props.children}
        </DownloadContext.Provider>
    )
}