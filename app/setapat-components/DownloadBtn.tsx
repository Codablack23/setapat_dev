"use client"

import { ButtonHTMLAttributes, MouseEventHandler, ReactNode, useContext, useState } from "react";
import { DownloadContext } from "../contexts/DownloadsContext";
import Spinner from "../(home)/components/Spinner";
import { v4 } from "uuid";

interface DownloadButttonProps extends ButtonHTMLAttributes<HTMLButtonElement>{
    url: string;
    fileName: string;
    children:ReactNode,
    onFail?:(err:unknown) => void;
    onSuccess?:() => void;
    spinnerProps?:Parameters<typeof Spinner>[0]
}

interface UseDownloadProps{
    url: string;
    format?: string;
    fileName?: string;
    onFail?:(err:unknown) => void;
    onSuccess?:() => void;
}

const addImageProtocol = (imageUrl:string)=>{
    if(imageUrl.startsWith("//")) return "https:" + imageUrl;
    return imageUrl;
    
}

const downloadImage = async (url:string,fileName:string) => {

    const imageUrl = addImageProtocol(url)

    console.log({imageUrl,fileName},"download-image")

    const res = await fetch(`/api/download?url=${encodeURIComponent(imageUrl)}`);
    if (!res.ok) throw new Error("Failed to fetch image");

    const blob = await res.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

export const getDownloadFile = async (url:string,fileName:string) => {

     const imageUrl = addImageProtocol(url)

    console.log({imageUrl,fileName},"getDownloadFile")


    const res = await fetch(`/api/download?url=${encodeURIComponent(imageUrl)}`);
    if (!res.ok) throw new Error("Failed to fetch image");

    const blob = await res.blob();

    const file = new File([blob],fileName)

    return {blob,file}
};


export default function DownloadButtton({spinnerProps,...props}:DownloadButttonProps){
    const [loading,setLoading] = useState(false);

    const {addDownloadedFiles} = useContext(DownloadContext)

    const handleClick:MouseEventHandler = async(e)=>{
        e.stopPropagation();
        try {
            setLoading(true);
            await downloadImage(props.url,props.fileName);
            addDownloadedFiles(props.url);
            props.onSuccess?.()
        } catch (error) {
            console.log(error);
            if(!props.onFail)  return false;
            props.onFail!(error);
        }
        finally{
            setLoading(false);
        }
    }


    if(loading){
        return <button {...props}>
            <Spinner {...spinnerProps} clasName="lg:hidden" height={16} width={16}/>
            <Spinner {...spinnerProps} clasName="hidden lg:inline-block"/>
        </button>
    }

    return (<button {...props} onClick={handleClick}>{props.children}</button>)

}
export function useDownload(props:UseDownloadProps){

    const [loading,setLoading] = useState(false);
    const {addDownloadedFiles} = useContext(DownloadContext)

    const handleDownload = async()=>{
        const fileId = v4()
        try {
            setLoading(true);
            await downloadImage(props.url,props.fileName ?? fileId);
            addDownloadedFiles(props.url);
            props.onSuccess?.()
        } catch (error) {
            console.log(error);
            if(!props.onFail)  return false;
            props.onFail!(error);
        }
        finally{
            setLoading(false);
        }
    }
    const handleDownloadFile = async(options:UseDownloadProps)=>{
        const fileId = v4()
        try {
            setLoading(true);
            await downloadImage(options.url,props.fileName ?? options.fileName ?? fileId);
            addDownloadedFiles(options.url);
            props.onSuccess?.()
        } catch (error) {
            options.onFail?.(error);
        }
        finally{
            setLoading(false);
        }
    }

    return {
        loading,
        handleDownload,
        handleDownloadFile,
    }

}