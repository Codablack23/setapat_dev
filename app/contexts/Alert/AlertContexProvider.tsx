import { useState } from "react";
import { ContextProvider } from "..";
import { AlertContext, AlertObject, AlertOptions, AlertType } from "./AlertContext";
import { v4 } from "uuid";
import { CustomErrorAlert } from "./components/ErrorAlert";

export default function AlertProvider({ children }: ContextProvider) {

    const [alerts, setAlerts] = useState<AlertObject[]>([])

    const openAlert = (alertOptions:AlertOptions) => {
        setAlerts(prev => {
            return [
                ...prev,
                { id: v4(), ...alertOptions,start:Date.now() }
            ]
        })
    }

    const closeAlert = (alertId: string) => {
        setAlerts(prev => prev.filter(alert => alert.id !== alertId))
    }

    return (
        <AlertContext.Provider value={{ alerts, openAlert }}>
            {children}
            <div className="fixed z-[1000000] top-4 right-4 min-w-[100%] md:min-w-[350px]">
               <ul className="flex flex-col-reverse flex-1 w-full gap-y-4">
                   <>{alerts.map(alert => (
                       <CustomErrorAlert
                           key={alert.id}
                           message={alert.message}
                           start={alert.start}
                           seconds={alert.seconds}
                           onClose={() => closeAlert(alert.id)}
                       />
                   ))}</>
               </ul>
            </div>
        </AlertContext.Provider>
    )
}