import axios, { AxiosError } from "axios"
import { api, getHeaderConfig } from "./repo"
import { ApiResponse } from "./type"

export class DesignerApplicationService {
    private static api: string = `${api}/applications`
    private static config = ()=>getHeaderConfig()
   

    static async apply(formData:Record<string,any>) {
        try {
            const res = await axios.post<ApiResponse>(`${this.api}/me`, formData, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;

        }
    }
  
}