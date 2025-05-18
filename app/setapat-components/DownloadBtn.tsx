"use client"

import { ButtonHTMLAttributes, MouseEventHandler, ReactNode, useContext, useState } from "react";
import { DownloadContext } from "../contexts/DownloadsContext";
import Spinner from "../(home)/components/Spinner";

interface DownloadButttonProps extends ButtonHTMLAttributes<HTMLButtonElement>{
    url: string;
    fileName: string;
    children:ReactNode,
    onFail?:(err:unknown) => void;
    onSuccess?:() => void;
    spinnerProps?:Parameters<typeof Spinner>[0]
}

const downloadImage = async (url:string,fileName:string) => {

    const res = await fetch(`/api/download?url=${encodeURIComponent(url)}`);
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

    const res = await fetch(`/api/download?url=${encodeURIComponent(url)}`);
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
            <Spinner {...spinnerProps}/>
        </button>
    }

    return (<button {...props} onClick={handleClick}>{props.children}</button>)

}