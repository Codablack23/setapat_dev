import axios, { AxiosError, AxiosResponse } from "axios";
import { api, buildQueryUrl, getHeaderConfig } from "./repo";
import {
  Data,
  OrderDetailData,
  ResizeExtraItem,
  RevisionCountObject,
} from "@/lib/interfaces";
import { ApiResponse } from "./type";

interface OrderData {
  [key: string]: any;
}

interface RateFormData {
  rating: number;
  message?: string;
}

interface ReceiptFilesRequestData {
  imageUrl: string;
  pdfUrl: string;
}

interface CreateOrderEditRequest {
  pages: {
    page: number;
    price: number;
    page_resizes: {
      unit: string;
      page: number;
      amount: number;
      height: number;
      width: number;
      design_type: string;
    }[];
    revisions: number;
  }[];
}

interface APIResponse<T = Record<string, any>> {
  status: "failed" | "success";
  blob?: Blob;
  data?: T;
  message?: string;
}

class OrdersService {
  private api: string = api as string;
  private defaultResponse: APIResponse = {
    status: "failed",
    message: "could connect to server please check your internet and try again",
  };
  async getOrders(queryObject?: Record<string, any>) {
    const url = buildQueryUrl(`${this.api}/orders`, queryObject ?? {});

    try {
      const res = await axios.get<APIResponse>(url, getHeaderConfig());
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async getOrder(id: string) {
    try {
      const res = await axios.get<APIResponse<{ order: OrderDetailData }>>(
        `${this.api}/orders/${id}`,
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse<{ order: OrderDetailData }>;
      }
      return this.defaultResponse as ApiResponse<{ order: OrderDetailData }>;
    }
  }
  async deleteOrder(id: string) {
    try {
      const res = await axios.delete<APIResponse>(
        `${this.api}/orders/${id}`,
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as ApiResponse<{ order: OrderDetailData }>;
      }
      return this.defaultResponse as ApiResponse<{ order: OrderDetailData }>;
    }
  }
  async createOrder(data: OrderData) {
    try {
      const res: AxiosResponse = await axios.post<APIResponse>(
        `${this.api}/orders/`,
        data,
        getHeaderConfig(),
      );
      return res.data;
    } catch (err) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async generateReceipt(order_id: string) {
    try {
      const res: AxiosResponse = await axios.post<APIResponse>(
        `${this.api}/orders/${order_id}/generate-receipt`,
        {},
        getHeaderConfig(),
      );
      return res.data as APIResponse;
    } catch (err) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse as APIResponse;
    }
  }
  async generateReceiptFiles(receiptId: string, data: ReceiptFilesRequestData) {
    try {
      const res: AxiosResponse = await axios.post<APIResponse>(
        `${this.api}/orders/receipt/files/${receiptId}/`,
        data,
        getHeaderConfig(),
      );
      return res.data as APIResponse;
    } catch (err) {
      console.log(err);
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse as APIResponse;
    }
  }
  async downloadReceipt(
    order_id: string,
    receiptType: "image" | "pdf" = "image",
  ) {
    try {
      const res: AxiosResponse = await axios.post<APIResponse>(
        `${this.api}/orders/receipt/${order_id}/downloads`,
        { receiptType },
        {
          ...getHeaderConfig(),
          responseType: "blob",
        },
      );
      return {
        blob: res.data as Blob,
        status: "success",
      } as APIResponse;
    } catch (err) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async addDesignBrief(id: string, data: OrderData) {
    try {
      const res = await axios.patch<APIResponse>(
        `${this.api}/orders/${id}/design-brief`,
        data,
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async updateDesignBrief(id: string, data: OrderData) {
    try {
      const res = await axios.patch<APIResponse>(
        `${this.api}/orders/${id}/update-design-brief`,
        data,
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async update(id: string, data: OrderData) {
    try {
      const res = await axios.post<APIResponse>(
        `${this.api}/orders/update/${id}`,
        data,
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async updateConfidentiality(id: string, confidential = false) {
    try {
      const res = await axios.patch<APIResponse>(
        `${this.api}/orders/${id}/make-confidential`,
        { confidential },
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }

  async startOrder(id: string, discountApplied: boolean = false) {
    try {
      const res = await axios.post<APIResponse>(
        `${this.api}/orders/${id}/payment/complete`,
        {
          discount_applied: discountApplied,
        },
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async createEdit(id: string, reqData: CreateOrderEditRequest) {
    try {
      const res = await axios.post<APIResponse>(
        `${this.api}/orders/${id}/edit`,
        reqData,
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async checkEditStatus(id: string) {
    try {
      const res = await axios.get<APIResponse>(
        `${this.api}/orders/${id}/edit`,
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async completeOrder(id: string) {
    try {
      const res = await axios.post<APIResponse>(
        `${this.api}/orders/${id}/complete`,
        {},
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async completeOrderEdit(id: string, editId: string) {
    try {
      const res = await axios.post<APIResponse>(
        `${this.api}/orders/${id}/edit/complete`,
        {
          edit_id: editId,
        },
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async rateOrder(id: string, formData: RateFormData) {
    try {
      const res = await axios.post<APIResponse>(
        `${this.api}/orders/${id}/review`,
        {
          comment: formData.message || undefined,
          rating: formData.rating,
        },
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
  async checkout(
    order_id: string,
    amount: number,
    edit_id?: string,
    payment_type: "ORDER" | "EDIT" = "ORDER",
  ) {
    try {
      const res = await axios.post<APIResponse>(
        `${this.api}/payments/checkout`,
        {
          order_id,
          amount:amount/10,
          payment_type,
          edit_id
        },
        getHeaderConfig(),
      );
      return res.data;
    } catch (err: any) {
      if (err instanceof AxiosError) {
        return err.response?.data as APIResponse;
      }
      return this.defaultResponse;
    }
  }
}

export default new OrdersService() as OrdersService;
