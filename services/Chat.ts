import axios, { AxiosError } from "axios"
import { api, getHeaderConfig } from "./repo"
import { ApiResponse } from "./type"

export interface MessageSubmission {
  id: string;
  type: "ORDER" | string;
  page_type: "PAGE" | "RESIZE" | string;
  resize_page: string | null;
  export_format: "PNG" | "JPG" | "PDF" | string;
  page: string;
  file_url: string;
  file_name: string;
  file_size: string;
  file_type: AttachmentTypes;
  file_extension: string;
}

export interface RevisionPerPage {
  [page: string]: {
    count: number;
    resize?: {
      [page: string]: {
        count: number;
      };
    };
  };
}


export interface ChatData{
    content?:string,
    is_read?:boolean,
    type:MessageType,
    sent?:boolean,
    loading?:boolean,
    is_delivered?:boolean,
    id?:string,
    attachments:Attachment[],
    order_submissions?:MessageSubmission[]
    created_at:string,
    sender:{
        id:string,
        [key:string]:any

    },
    revisions?:RevisionPerPage,
    order_edit?:{
      id:string,
      [key:string]:any
    }

}

export enum AttachmentTypes {
  IMAGE = 'IMAGE',
  AUDIO = 'AUDIO',
  VIDEO = 'VIDEO',
  DOCUMENT = 'DOCUMENT',
}

export interface Attachment{
    file_url:string,
    type:AttachmentTypes,
    name:string,
    file_size:number,
    extension:string
}

export enum MessageType {
  TEXT = 'TEXT',
  ATTACHMENT = 'ATTACHMENT',
  VOICE_NOTE = 'VOICE_NOTE',
  SUBMISSION = 'SUBMISSION',
}

export interface ChatPayload{
    content?:string,
    attachments?:Attachment[]
}


class ChatService{
    private api:string = `${api as string}/conversations`
    private config = getHeaderConfig

    async getMessages(conversationId:string){
        try {
            const res = await axios.get(`${this.api}/${conversationId}/messages`,this.config())
            return res.data as ApiResponse<{messages:ChatData[]}>;
        }
        catch(err){
           return {
            status:"failed",
            message:"An error occured could not get messages",
            ...(err as AxiosError).response
           } as ApiResponse as ApiResponse<{messages:ChatData[]}>
        }
    }

    async sendMessage(id:string,data:ChatPayload){
    
        const axioConfig = this.config();
        const url = `${this.api}/${id}/messages/`;

        try {
            const res = await axios.post(url,data,axioConfig)
            return res.data as ApiResponse
        }
        catch(err:any){
            return {
                status:"failed",
                message:"An error occured could not send message",
                ...(err as AxiosError)?.response
            }
        }
    }

}

export default new ChatService() as ChatService