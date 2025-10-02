import axios, { AxiosError } from "axios"
import { api, getHeaderConfig } from "./repo"
import { ApiResponse, RegistrationResponse } from "./type"
import { Data } from "@/lib/interfaces"


class VoucherService {
    private api: string = `${api}/discounts`
    private config = ()=>getHeaderConfig()
   
    async validateVoucher(code: string) {
        try {
            const res = await axios.get<ApiResponse>(`${this.api}/${code}`, this.config())
            return res.data
        }
        catch (err: any) {
            return {
                status:"failed",
                message:"An error occurred could not validate voucher",
                ...(err as AxiosError<ApiResponse>).response?.data
            } as ApiResponse
        }
    }
    async applyVoucher(code: string,orderId:string) {
        try {
            const res = await axios.post<ApiResponse<{voucher:Data}>>(`${this.api}/${code}/apply`,{order_id:orderId},this.config())
            return res.data
        }
        catch (err: any) {
            return {
                status:"failed",
                message:"An error occurred could not apply voucher",
                ...(err as AxiosError<ApiResponse>).response?.data
            } as ApiResponse<{voucher:Data}>
        }
    }
  
}

const VoucherProvider = new VoucherService()

export default VoucherProvider;