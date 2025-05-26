import axios, { AxiosError } from "axios"
import { api, getHeaderConfig } from "./repo"
import { ApiResponse, RegistrationResponse } from "./type"
interface RegisterDetails {
    email: string,
    password: string,
    phoneNumber: string,
    firstName: string,
    lastName: string,
    [key: string]: any
}
interface UpdateDetails {
    email: string,
    phoneNumber: string,
    firstName: string,
    lastName: string,
    [key: string]: any
}

class Accounts {
    private api: string = api as string
    private config = ()=>getHeaderConfig()

    getAuthToken(){
        
    }

    async getAuthState() {
        try {
            const res = await axios.get<ApiResponse>(`${this.api}/accounts`, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;
        }
    }

    async login(email: string, password: string) {
        try {
            const res = await axios.post<ApiResponse>(`${this.api}/accounts/login`, { email, password }, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;
        }
    }
     async googleLogin(token:string) {
        try {
            const res = await axios.post<ApiResponse>(`${this.api}/auth/google`, { token }, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;
        }

    }
    async logout() {
        try {
            const res = await axios.post<ApiResponse>(`${this.api}/accounts/logout`, {}, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;

        }
    }
    async getNotifications() {
        try {
            const res = await axios.get<ApiResponse>(`${this.api}/accounts/notifications`, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;

        }
    }
    async deleteNotification(id: string) {
        try {
            const res = await axios.delete<ApiResponse>(`${this.api}/accounts/notifications/${id}`, this.config())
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
            const res = await axios.patch<ApiResponse>(`${this.api}/accounts/notifications/${id}`, {}, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;

        }
    }
    async register(details: RegisterDetails) {
        try {
            const res = await axios.post<RegistrationResponse>(`${this.api}/accounts/create`, details, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<RegistrationResponse>).response?.data as RegistrationResponse;

        }
    }
    async updateProfile(details: UpdateDetails) {
        try {
            const res = await axios.post<ApiResponse>(`${this.api}/accounts/update-profile`, details, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;

        }
    }
    async forgotPassword(email: string) {
        try {
            const { data } = await axios.post<ApiResponse>(`${this.api}/accounts/forgot-password`, { email }, this.config())
            return data
        }
        catch (err) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;

        }
    }
    async resetPassword(id: string, password: string) {
        try {
            const { data } = await axios.post<ApiResponse>(`${this.api}/accounts/reset-password/${id}`, { password }, this.config())
            return data
        }
        catch (err) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;

        }
    }
}

export default new Accounts() as Accounts