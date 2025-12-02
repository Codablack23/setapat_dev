/** @format */

import axios, { AxiosError } from "axios";
import { api, BASE_API_V1,getHeaderConfig } from "./repo";
import { ApiResponseData } from "./type";

interface OrderData {
	[key: string]: any;
}


export interface DesignSampleData{
	id: string;
	designType: string;
	designPackage: string;
	likes: number;
	order: number;
	assetURL: string;
	category: string;
	createdAt: string; // Consider using `Date` if you parse it
	updatedAt: string;
	design_likes: any[]; // Replace `any` with actual type if known
	isLiked: boolean;
	isFavourite: boolean;
}
export interface SampleData{
	id: string;
	design_type: string;
	package: string;
	likes: number;
	order: number;
	url: string;
	category: string;
	is_liked: boolean;
	is_favourite: boolean;
}
export interface DesignSampleMetadata{
	[key: string]: {
		is_liked:boolean,
		is_favourite:boolean,
	};
}

export interface DesignSampleResponseData {
	designSample:DesignSampleData
}
export interface DesignSamplesResponseData {
	samples:SampleData[]
}
export interface DesignSampleMetadataResponseData {
	samples_metadata:DesignSampleMetadata
}

interface APIResponse<T=OrderData> {
	designSamples: any;
	status: string;
	error?: unknown;
	error_message?: string;
	data?:T;
}


interface Params{
	[key:string]:any
}

class Query{
	static buildQuery(params?:Params){
		if(!params) return undefined;

		const validParamObject:Params = {}

		const paramKeys = Object.keys(params)
		paramKeys.forEach(key => {
			if(params[key]) {
				validParamObject[key] = params[key];
			}
		})



		const query = new URLSearchParams(Object.entries(validParamObject)).toString()
		return "?" + query
	}
}

class DesignService {
	private api: string = api as string;
	async getDesignSamples(params?:Params) {
		const query = Query.buildQuery(params)

		try {
			const res = await axios.get<APIResponse<DesignSamplesResponseData>>(
				`${this.api}/design-samples${query?query:""}`,
				getHeaderConfig(),
			);
			return res.data as APIResponse<DesignSamplesResponseData>;
		} catch (err: any) {
			console.log({err});
			return (err as AxiosError<APIResponse>).response?.data as APIResponse<DesignSamplesResponseData>;
		}
	}
	async getDesignSampleMetadata(params?:Params) {
		const query = Query.buildQuery(params)
		try {
			const res = await axios.get<APIResponse<DesignSampleMetadataResponseData>>(
				`${this.api}/design-samples/metadata${query?query:""}`,
				getHeaderConfig(),
			);
			return res.data;
		} catch (err: any) {
			console.log({err});
			return (err as AxiosError<APIResponse<DesignSampleMetadataResponseData>>).response?.data;
		}
	}
	async getDesignSample(id:string) {
		try {
			const res = await axios.get<APIResponse<DesignSampleResponseData>>(
				`${this.api}/design-samples/${id}`,
				getHeaderConfig(),
			);
			return res.data;
		} catch (err: any) {
			console.log({err});
			return (err as AxiosError<APIResponse>).response?.data;
		}
	}
	async react(id: string) {
		try {
			const res = await axios
				.post<ApiResponseData>(
					`${this.api}/design-samples/${id}/react`,
					{},
					getHeaderConfig(),
				)
			return res.data;
		} catch (err: any) {
			return (err as AxiosError).response?.data as ApiResponseData;
		}
	}
}

export default new DesignService() as DesignService;
