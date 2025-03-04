
export interface ApiResponseData{
    [key: string]: any;
}

export interface ApiResponse{
    status:"success" | "failed"
    message:string,
    errors:unknown,
    error:unknown,
    data? : ApiResponseData | null;
}

export interface RegistrationResponseData{
    user: {
        email: string,
        firstName: string,
        lastName: string,
        userId: string,
        photoURL: string
    }
}

export interface RegistrationResponse extends ApiResponse {
    data:RegistrationResponseData | null
}
