import { data } from "autoprefixer"
import axios, { Axios, AxiosError } from "axios"
import { api, axiosHeaderConfig } from "./repo"

interface OrderData {
    [key: string]: any
}
interface APIResponse {
    status: string,
    error?: unknown,
    error_message?: string,
    data?: {
        [key: string]: any
    }
}


class DesignService {
    private api: string = api as string
    async getDesignSamples() {
        try {
            const res = await axios.get<APIResponse>(`${this.api}/design-samples/`, axiosHeaderConfig)
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError<APIResponse>).response?.data
        }
    }
    async react(id: string) {
        try {
            const res: any = await axios.post(`${this.api}/design-samples/reaction/${id}`, {}, axiosHeaderConfig).then((res) => {
                return res
            }).catch((err) => {
                return err.response
            })
            return res.data
        }
        catch (err: any) {
            return (err as AxiosError).response?.data
        }
    }

}

export default new DesignService() as DesignService