export const api = process.env.NEXT_PUBLIC_API;
export const BASE_API_V1 = "https://api.setapat.com"


export const getHeaderConfig = () => {
	try {
		const token = localStorage.getItem("SETAPAT_AUTH_TOKEN");
		return {
			withCredentials: true,
			headers: token ? { Authorization: `Bearer ${token}` } : {},
		};
	} catch {
		return { withCredentials: true };
	}
};



