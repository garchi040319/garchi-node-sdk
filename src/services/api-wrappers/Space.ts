import { AddLanguageParams, AddWebhookParams, BrandVoice, CalendarResponse, CreatePageResponse, GarchiCategory, GarchiSpace, GarchiSpaceAPIResponse, GarchiSpaceCreate, GetCalendarParams, PaginateQueryParams, PaginatedResponse, SectionTemplate, SpaceLanguage, SpaceWebhook, UpdateBrandVoiceParams } from "../../types";
import APIClient from "../APIClient";

class Space extends APIClient {
   

    async categories(space_uid: string) : Promise<GarchiCategory[]> {
        try {
            const response = await this.client.get(`/space/${space_uid}/categories`);
            const data = response.data as {
                data: GarchiCategory[]
            }
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async getAll(params: PaginateQueryParams) : Promise<GarchiSpaceAPIResponse> {
        try {
            const response = await this.client.get('/spaces', {
                params
            });
            const data = response.data as GarchiSpaceAPIResponse;
            return data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    } 
    
    async get(space_uid: string) : Promise<GarchiSpace> {
        try {
            const response = await this.client.get(`/space/${space_uid}`);
            const data = response.data as {
                data: GarchiSpace
            }
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async create(params: GarchiSpaceCreate): Promise<GarchiSpace> {
        try {
            const formData = new FormData()
            formData.append('name', params.name)
            if(params.logo) {
                formData.append('logo', params.logo)
            }
            const response = await this.client.post('/space', formData);
            const data = response.data as {
                data: GarchiSpace
            }
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async update(space_uid: string, params: {
        name?: string,
        logo?: File
    }) : Promise<string> {
        try {
            const formData = new FormData();
            if(params.name) {
                formData.append('name', params.name)
            }
            if(params.logo) {
                formData.append('logo', params.logo)
            }
            const response = await this.client.post(`/update/space/${space_uid}`, formData);
            const data = response.data as {
                data: string
            }
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async delete(space_uid: string) : Promise<string> {
        try {
            const response = await this.client.post(`/delete/space/${space_uid}`);
            const data = response.data as {
                data: string
            }
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async listPages(space_uid: string) : Promise<CreatePageResponse[]> {
        try {
            const response = await this.client.get(`/space/${space_uid}/pages`);
            const data = response.data
            return data as CreatePageResponse[];
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async listSectionTemplates(space_uid: string) : Promise<SectionTemplate[]> {
        try {
            const response = await this.client.get(`/space/${space_uid}/section_templates`);
            const data = response.data
            return data as SectionTemplate[];
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    /** The languages added to a space, besides the default one. */
    async listLanguages(space_uid: string): Promise<SpaceLanguage[]> {
        return (await this.send<{ data: SpaceLanguage[] }>("get", this.spaceUrl(space_uid, "languages"))).data;
    }

    /**
     * Add a language to a space.
     *
     * @returns All the languages of the space.
     */
    async addLanguage(params: AddLanguageParams): Promise<SpaceLanguage[]> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: SpaceLanguage[] }>("post", this.spaceUrl(space_uid, "languages"), { body })).data;
    }

    /**
     * Have Garchi call a URL when this kind of content changes. The webhook
     * secret that signs the calls is shown only in the dashboard.
     */
    async addWebhook(params: AddWebhookParams): Promise<SpaceWebhook> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: SpaceWebhook }>("post", this.spaceUrl(space_uid, "webhooks"), { body })).data;
    }

    /** How the content of a space should sound. Part of Garchi Pro. */
    async getBrandVoice(space_uid: string): Promise<BrandVoice> {
        return (await this.send<{ data: BrandVoice }>("get", this.spaceUrl(space_uid, "brand_voice"))).data;
    }

    /** Save the brand voice of a space. Part of Garchi Pro. */
    async updateBrandVoice(params: UpdateBrandVoiceParams): Promise<BrandVoice> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: BrandVoice }>("post", this.spaceUrl(space_uid, "brand_voice"), { body })).data;
    }

    /** What is scheduled, published and updated between two dates. Part of Garchi Pro. */
    async getCalendar(params: GetCalendarParams): Promise<CalendarResponse> {
        const { space_uid, sources, kinds, ...query } = params;
        return this.send("get", this.spaceUrl(space_uid, "calendar"), {
            params: { ...query, sources: sources?.join(","), kinds: kinds?.join(",") }
        });
    }
}

export default Space;
