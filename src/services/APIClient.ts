import axios, { AxiosInstance } from "axios";
import { GarchiCMSInitOptions } from "../types";

class APIClient {

    client: AxiosInstance


    constructor(options: GarchiCMSInitOptions | null) {
        
        this.client = axios.create({
            baseURL: "https://garchi.co.uk/api/v2",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "Authorization": `Bearer ${options?.api_key || process.env.GARCHI_API_KEY}`,
                ...options?.headers
            }
        })

    }

    /**
     * Send a request and return the response body. Throws the API's error
     * body (GarchiAPIError), as every method of the SDK does.
     */
    protected async send<T>(method: "get" | "post", url: string, options: { params?: object, body?: object } = {}): Promise<T> {
        try {
            const response = await this.client.request({
                method,
                url,
                params: options.params,
                data: method === "post" ? options.body ?? {} : undefined,
                // A form goes out as one. With the JSON default above, axios would turn it into JSON and lose the file.
                headers: options.body instanceof FormData ? { "Content-Type": "multipart/form-data" } : undefined
            });
            return response.data as T;
        } catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    /** The address of something in a space, with every part made safe for a URL. */
    protected spaceUrl(space_uid: string, ...parts: Array<string | number>): string {
        return "/space/" + [space_uid, ...parts].map((part) => encodeURIComponent(String(part))).join("/");
    }
}

export default APIClient;