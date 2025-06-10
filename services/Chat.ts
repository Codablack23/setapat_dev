import axios from "axios"
import { api, getHeaderConfig } from "./repo"
import { Data } from "@/app/(home)/design-plan/one-off/interfaces"


export interface Error{
    error?:unknown,
    error_message?:string
}

interface APIResponse{
    status:string,
    error?:unknown,
    error_code?:unknown,
    error_message?:string,
    data?:{
        [key:string]:any,
        messages?: ChatData[]
        message?:ChatData
    },
    message?:string
}

export interface ChatData{
    message:string,
    read?:boolean,
    sent?:boolean,
    chatId?:string,
    orderId:string,
    isSubmission?:boolean,
    senderRole?:"user"|"designer"
    attachments?:{
        [key:string]:any,
    }[],
    createdAt?:string,
    [key:string]:any
}

interface ChatPayload{
    message:string,
    orderId:string,
    attachment?:Data[]
}

class ChatService{
    private api:string = `${api as string}/users`
    private config = getHeaderConfig

    async getMessages(){
        let response:APIResponse = {
            status:"failed",
            error_message:"could connect to server please check your internet and try again"
        }
        try {
            const res = await axios
            .get(`${this.api}/messages`,this.config())
            .then((res)=>res.data)
            .catch((err)=>err.response.data)
            response.status = res.status ? res.status : "failed"
            response.data = res.data
            response.error_code = res.error_code ? res.error_code : ""
            response.error_message = res.error_message ? res.error_message : "An error code could not get favourites"
            response.message = res.error_message ? res.error_message : null
        }
        catch(err:any){
            response.error = err
            response.status = "failed"
        }
        return response

    }
    async getMessage(reciever:string){
        let response:APIResponse = {
            status:"failed",
            error_message:"could connect to server please check your internet and try again"
        }
        try {
            const res = await axios
            .get(`${this.api}/messages/${reciever}`,this.config())
            .then((res)=>res.data)
            .catch((err)=>err.response.data)
            response.status = res.status ? res.status : "failed"
            response.data = res.data
            response.error_code = res.error_code ? res.error_code : ""
            response.error_message = res.error_message ? res.error_message : "An error code could not get favourites"
            response.message = res.error_message ? res.error_message : null
        }
        catch(err:any){
            response.error = err
            response.status = "failed"
        }
        return response

    }
    async getMessageByOrderId(id:string){
        let response:APIResponse = {
            status:"failed",
            error_message:"could connect to server please check your internet and try again"
        }
        try {
            const res = await axios
            .get(`${this.api}/message/${id}`,this.config())
            .then((res)=>res.data)
            .catch((err)=>err.response.data)
            response.status = res.status ? res.status : "failed"
            response.data = res.data
            response.error_code = res.error_code ? res.error_code : ""
            response.error_message = res.error_message ? res.error_message : "An error code could not get favourites"
            response.message = res.error_message ? res.error_message : null
        }
        catch(err:any){
            response.error = err
            response.status = "failed"
        }
        return response

    }
    async sendMessage(data:ChatPayload){
        let response:APIResponse = {
            status:"failed",
            error_message:"could connect to server please check your internet and try again"
        }
        try {
            const res = await axios
            .post(`${this.api}/messages/`,data,this.config())
            .then((res)=>res.data)
            .catch((err)=>err.response.data)
            response.status = res.status ? res.status : "failed"
            response.data = res.data
            response.error_code = res.error_code ? res.error_code : ""
            response.error_message = res.error_message ? res.error_message : "An error code could not get favourites"
            response.message = res.error_message ? res.error_message : null
        }
        catch(err:any){
            response.error = err
            response.status = "failed"
        }
        return response
    }

}

export default new ChatService() as ChatService