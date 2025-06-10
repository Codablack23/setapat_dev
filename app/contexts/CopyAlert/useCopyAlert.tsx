import { useContext } from "react";
import { CopyContext } from "./CopyContext";

export default function useCopyAlert(){
    const alertContext = useContext(CopyContext);
    if(!alertContext) throw new Error("Copy Alert Context can only be used within Copy Alert Context Provider");
    return alertContext
}