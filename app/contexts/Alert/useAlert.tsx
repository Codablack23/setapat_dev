import { useContext } from "react";
import { AlertContext } from "./AlertContext";

export default function useAlert(){
    const alertContext = useContext(AlertContext);
    if(!alertContext) throw new Error("Alert Context can only be used within Alert Context Provider");
    return alertContext
}