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
interface UpdateDetails {
    email: string,
    phoneNumber: string,
    firstName: string,
    lastName: string,
    [key: string]: any
}

class Auth {
    private api: string = `${api}/auth`
    private config = ()=>getHeaderConfig()

    async getAuthState() {
        try {
            const res = await axios.get<ApiResponse>(`${this.api}/status`, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;
        }
    }

    async login(email: string, password: string) {
        try {
            const res = await axios.post<ApiResponse>(`${this.api}/login`, { email, password }, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;
        }
    }
     async googleLogin(access_token:string) {
        try {
            const res = await axios.post<ApiResponse>(`${this.api}/google-login`, { access_token }, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as any;
        }

    }
    async logout() {
        try {
            const res = await axios.post<ApiResponse>(`${this.api}/logout`, {}, this.config())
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
            const res = await axios.post<RegistrationResponse>(`${this.api}/register`, details, this.config())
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
    async getAllowedSwitchAccounts() {
        try {
            const { data } = await axios.get<ApiResponse>(`${this.api}/account-switch`, this.config())
            return data
        }
        catch (err) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;

        }
    }
    async initiateAccountSwitch(target:string) {
        try {
            const { data } = await axios.post<ApiResponse>(`${this.api}/account-switch/initiate`,{target} ,this.config())
            return data
        }
        catch (err) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;

        }
    }

    
}

export default new Auth() as Auth