"use client"
import { io, Socket } from "socket.io-client";
import { DefaultEventsMap } from "socket.io/dist/typed-events";


interface Data{
    [key: string]: any;
}

type SocketListenerFunction = (data?:Data)=>void;
// type SocketEventListener = ;

interface SocketServiceInterface{
    connectUser:(username:string,user_id:string)=>void
    eventListener:(event:string, listenerCallback:SocketListenerFunction) => void

}

class SocketService implements SocketServiceInterface{
    
    private socket:Socket<DefaultEventsMap, DefaultEventsMap>;

    constructor(){
        this.socket = io(
            process.env.NEXT_PUBLIC_SOCKET_API?process.env.NEXT_PUBLIC_SOCKET_API:"http://localhost:5506",
            {autoConnect:true}
        ).connect()
    }
    connectUser(username:string,user_id:string){
        this.socket.emit("connect-user",{username,user_id})
    }
    emitEvent<T>(event:string,data:T){
        this.socket.emit("event",data)
    }
    eventListener(event:string,listenerCallback:SocketListenerFunction){
        this.socket.on(event,listenerCallback)
        return ()=>{
            this.socket.off(event,listenerCallback)
        }
    }
    listenToMessage(callback:SocketListenerFunction){
        this.socket.on("new-message",callback)
        return ()=>{
            this.socket.off("new-message",callback)
        }
    }


}

const SocketProvider = new SocketService()

export default SocketProvider