import { data } from "autoprefixer"
import axios from "axios"
import { api, axiosHeaderConfig } from "./repo"

interface OrderData{
    [key:string]:any
}
interface APIResponse{
    status:string,
    error?:unknown,
    error_message?:string,
    data?:{
        [key:string]:any
    },
    user?:{
        [key:string]:any
    },
    message?:string
}


class DesignService{
    private api:string = api as string
    private response:APIResponse = {
        status:"failed",
        error_message:"could connect to server please check your internet and try again"
    }
    async getDesignSamples(){
        let apiResponse = {...this.response}
        try {
        const res:any = await axios.get(`${this.api}/design-samples/`,axiosHeaderConfig).then((res)=>{
            return res
           }).catch((err)=>{
             return err.response
           })
            return res.data
           }
          catch(err:any){
           apiResponse.error = err
           return apiResponse
         }
    }
    async react(id:string){
        let apiResponse = {...this.response}
        try {
        const res:any = await axios.post(`${this.api}/design-samples/reaction/${id}`,{},axiosHeaderConfig).then((res)=>{
            return res
           }).catch((err)=>{
             return err.response
           })
            return res.data
           }
          catch(err:any){
           apiResponse.error = err
           return apiResponse
         }
    }
   
}

export default new DesignService() as DesignService