export const api = process.env.NEXT_PUBLIC_API;
export const BASE_API_V1 = "https://api.setapat.com"

export function buildQueryUrl(baseUrl: string, params: Record<string, any>): string {
  const url = new URL(baseUrl);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, String(value));
    }
  });

  return url.toString();
}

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



