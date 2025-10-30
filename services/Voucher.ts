import axios, { AxiosError } from "axios"
import { api, getHeaderConfig } from "./repo"
import { ApiResponse, RegistrationResponse } from "./type"
import { Data } from "@/lib/interfaces"

export interface UsedDiscount {
  id: string;
  amount: number;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
}


export interface Voucher {
  id: string;
  type: "PERCENTAGE" | "FLAT" ; // you can expand this enum if needed
  code: string;
  description: string | null;
  duration_hours: number | null;
  is_one_time: boolean;
  is_active: boolean;
  max_use: number | null;
  amount: string; // stored as string (e.g., "30.00")
  min_order_amount: string | null;
  max_discount_amount: string | null;
  starts_at: string | null; // ISO date string
  expires_at: string | null;
  active_time: string | null;
  active_days: string | null;
  created_at: string; // ISO date string
  updated_at: string; // ISO date string
  used_discounts: UsedDiscount[];
  used_discount_amount: number;
}


class VoucherService {
    private api: string = `${api}/discounts`
    private config = ()=>getHeaderConfig()
   
    async validateVoucher(code: string) {
        try {
            const res = await axios.get<ApiResponse<{voucher:Voucher}>>(`${this.api}/${code}`, this.config())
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
            const res = await axios.post<ApiResponse<{voucher:Voucher}>>(`${this.api}/${code}/apply`,{order_id:orderId},this.config())
            return res.data
        }
        catch (err: any) {
            return {
                status:"failed",
                message:"An error occurred could not apply voucher",
                ...(err as AxiosError<ApiResponse>).response?.data
            } as ApiResponse<{voucher:Voucher}>
        }
    }
  
}

const VoucherProvider = new VoucherService()

export default VoucherProvider;