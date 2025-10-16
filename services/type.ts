
export interface ApiResponseData{
    [key: string]: any;
}

export interface ApiResponse<T=ApiResponseData>{
    status:"success" | "failed"
    message:string,
    errors:unknown,
    data?:T;
}

export interface RegistrationResponseData{
    user: {
        email: string,
        firstname: string,
        telegram_handle:string,
        phone_number:string,
        lastname: string,
        id: string,
        avatar: string
        [key:string]:any
    }
    token:string
}

export interface RegistrationResponse extends ApiResponse {
    data?:RegistrationResponseData
}
