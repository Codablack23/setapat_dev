import {Agent} from "https"

const agent = new Agent({
	rejectUnauthorized: false,
});

export const api = process.env.NEXT_PUBLIC_API;
export const axiosHeaderConfig = {
	headers: { "Access-Control-Allow-Origin": "Set-Cookie" },
	withCredentials: true,
	httpsAgent: agent,
};
