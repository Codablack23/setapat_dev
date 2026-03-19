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

export enum FeedBackCategory {
  DESIGN_ORDER = "design_order",
  DESIGN_BILLING = "design_billing",
  REFUNDS = "refunds",
  CUSTOMER_SERVICE = "customer_service",
  I_HAVE_A_SUGGESTION = "i_have_a_suggestion",
  CANT_LOG_INTO_ACCOUNT = "i_can't_log_into_my_account",
  CANT_DOWNLOAD_FILES = "i_can't_download_files",
  DELETE_ACCOUNT_AND_DATA = "i_want_to_delete_my_account_and_data",
  OTHERS = "others",
}

export enum FeedbackType {
  ISSUE = "ISSUE",
  SUGGESTION = "SUGGESTION",
}

export interface FeedbackPayload {
  category: FeedBackCategory;
  type: FeedbackType;
  comment: string;
}

class UserService {
    private api: string = `${api}/users`
    private config = ()=>getHeaderConfig()

    async getUserProfile() {
        try {
            const res = await axios.get<ApiResponse>(`${this.api}/me`, this.config())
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

    async updateProfile(details: UpdateDetails) {
        try {
            const res = await axios.patch<ApiResponse>(`${this.api}/profile`, details, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;

        }
    }
    async updateAvatar(avatar:string) {
        try {
            const res = await axios.patch<ApiResponse>(`${this.api}/avatar`, {avatar}, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;

        }
    }

    async submitFeedback(payload: FeedbackPayload) {
        try {
            const res = await axios.post<ApiResponse>(`${api}/feedback/suggestions`, payload, this.config())
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<ApiResponse>).response?.data as ApiResponse;
        }
    }
  
}

export default new UserService() as UserService