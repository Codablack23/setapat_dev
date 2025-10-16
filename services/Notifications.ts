import axios, { AxiosError } from "axios"
import { api, getHeaderConfig } from "./repo"
import { ApiResponse, RegistrationResponse } from "./type"
interface RegisterDetails {
    email: string,
    password: string,
    phone_number: string,
    firstname: string,
    lastname: string,
    [key: string]: any
}

export enum Gender{
    MALE="MALE",
    FEMALE="FEMALE",
}
interface UpdateDetails {
    email?: string,
    phone_number?: string,
    firstname?: string,
    lastname?: string,
    telegram_handle?:string,
    reason?:string,
    gender?:Gender
}

class UserService {
    private api: string = `${api}/notifications`
    private config = ()=>getHeaderConfig()


    async getNotifications() {
        try {
            const res = await axios.get<ApiResponse>(`${this.api}`, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;

        }
    }
    async deleteNotification(id: string) {
        try {
            const res = await axios.delete<ApiResponse>(`${this.api}/${id}`, this.config())
            return res.data
        }
        catch (err: any) {
            if (err instanceof AxiosError && err.response && err.response.data) {
                return err.response?.data as ApiResponse
            }
            return {
                status: "failed",
                message: (err as Error).message ?? "An unknown error occured please try again later"
            } as ApiResponse

        }
    }
    async readNotification(id: string) {
        try {
            const res = await axios.patch<ApiResponse>(`${this.api}/${id}`, {}, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;

        }
    }
  
}

export default new UserService() as UserService