import axios, { AxiosError, AxiosResponse } from "axios"
import { api, axiosHeaderConfig } from "./repo"

interface OrderData {
  [key: string]: any
}

interface RateFormData{
  rating:number,
  message?:string
}
interface APIResponse {
  status: "failed" | "success",
  data?: {
    [key: string]: any
  },
  message?: string
}


class OrdersService {
  private api: string = api as string
  private defaultResponse: APIResponse = {
    status: "failed",
    message: "could connect to server please check your internet and try again"
  }
  async getOrders() {
    try {
      const res = await axios.get<APIResponse>(`${this.api}/orders`, axiosHeaderConfig)
      return res.data
    }
    catch (err: any) {
      if(err instanceof AxiosError) {
        return err.response?.data as APIResponse
      }
      return this.defaultResponse;
    }
  }
  async getOrder(id: string) {
    let apiResponse = { ...this.defaultResponse }
    try {
      const res = await axios.get<APIResponse>(`${this.api}/orders/${id}`, axiosHeaderConfig)
      return res.data
    }
    catch (err: any) {
      if(err instanceof AxiosError) {
        return err.response?.data as APIResponse
      }
      return this.defaultResponse;
    }
  }
  async deleteOrder(id: string) {
    try {
      const res = await axios.delete<APIResponse>(`${this.api}/orders/${id}`, axiosHeaderConfig)
      return res.data
    }
    catch (err: any) {
      if(err instanceof AxiosError) {
        return err.response?.data as APIResponse
      }
      return this.defaultResponse;
    }
  }
  async createOrder(data: OrderData) {
    try {
      const res: AxiosResponse = await axios.post<APIResponse>(`${this.api}/orders/`, data, axiosHeaderConfig)
      return res.data
    } catch (err) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse
      }
      return this.defaultResponse
    }
  }
  async addDesignBrief(id: string, data: OrderData) {
    try {
      const res = await axios.post<APIResponse>(`${this.api}/orders/design-brief/${id}`, data, axiosHeaderConfig)
      return res.data
    }
    catch (err: any) {
      if(err instanceof AxiosError) {
        return err.response?.data as APIResponse
      }
      return this.defaultResponse
    }
  }
  async update(id: string, data: OrderData) {
    try {
      const res = await axios.post<APIResponse>(`${this.api}/orders/update/${id}`, data, axiosHeaderConfig)
      return res.data
    }
    catch (err: any) {
      if(err instanceof AxiosError){
        return err.response?.data as APIResponse
      }
      return this.defaultResponse
    }
  }

  async startOrder(id: string) {
    try {
      const res = await axios.post<APIResponse>(`${this.api}/orders/start-order/${id}`, {paymentStatus: "paid"}, axiosHeaderConfig)
      return res.data
    }
    catch (err: any) {
      if(err instanceof AxiosError){
        return err.response?.data as APIResponse
      }
      return this.defaultResponse
    }
  }
  async completeOrder(id: string) {
    try {
      const res = await axios.post<APIResponse>(`${this.api}/orders/completed/${id}`, {}, axiosHeaderConfig)
      return res.data
    }
    catch (err: any) {
      if(err instanceof AxiosError){
        return err.response?.data as APIResponse
      }
      return this.defaultResponse
    }
  }
  async rateOrder(id: string,formData:RateFormData) {
    try {
      const res = await axios.post<APIResponse>(`${this.api}/orders/reviews/${id}`, {
        ...formData,message:formData.message || undefined},
        axiosHeaderConfig
      )
      return res.data
    }
    catch (err: any) {
      if(err instanceof AxiosError){
        return err.response?.data as APIResponse
      }
      return this.defaultResponse
    }
  }
}

export default new OrdersService() as OrdersService