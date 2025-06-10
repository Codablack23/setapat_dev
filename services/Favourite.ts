import axios from "axios"
import { api, getHeaderConfig } from "./repo"

interface APIResponse{
    status:"failed" | "success" | string,
    error?:unknown,
    error_code?:unknown,
    error_message?:string,
    data?:{
        [key:string]:any
    },
    message?:string
}

class FavouriteService{
    private api:string = api as string
    private config = getHeaderConfig

    async getFavourites(){
        let response:APIResponse = {
            status:"failed",
            error_message:"could connect to server please check your internet and try again"
        }
        try {
            const res = await axios
            .get(`${this.api}/accounts/favourites`,this.config())
            .then((res)=>res.data)
            .catch((err)=>err.response.data)
            response.status = res.status ? res.status : "failed"
            response.data = res.data ? res.data : []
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
    async removeFavourite(id:string){
        const response:APIResponse = {
            status:"failed",
            error_message:"could connect to server please check your internet and try again"
        }
        try {
         const res = await axios.delete(`${this.api}/accounts/favourites/${id}`,this.config()).then((res)=>{
          return res
         }).catch((err)=>{
           return err.response
         })
          return res.data
         }
        catch(err:any){
         response.error = err
         return response
        }
       
    } 
    async addFavourite(designId:string){
        const response:APIResponse = {
            status:"failed",
            error_message:"could connect to server please check your internet and try again"
        }
        try {
         const res = await axios.post(`${this.api}/accounts/favourites`,{designId},this.config()).then((res)=>{
          return res
         }).catch((err)=>{
           return err.response
         })
          return res.data
         }
        catch(err:any){
         response.error = err
         return response
        }
       
    } 
}

export default new FavouriteService() as FavouriteService