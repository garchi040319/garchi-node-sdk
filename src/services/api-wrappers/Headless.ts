import { AddSectionParams, BlankSectionRequest, BlankSectionResponse, CreateOrUpdateSectionTemplateParams, CreatePageRequest, CreatePageResponse, CreateSectionTemplateParams, GarchiAsset, GarchiPage, GetPageForEditingParams, GetPageParams, ListManagedPagesParams, ListResponse, ManagedPage, ManagedPageWithSections, ManagedSection, ManagedSectionTemplate, MoveSectionParams, PageRef, SectionRef, UpdatePageParams, UpdateSectionContentParams, UpdateSectionTemplatePropParams } from "../../types";
import APIClient from "../APIClient";

class Headless extends APIClient {

    async getAsset(file_name: string, space_uid: string) : Promise<GarchiAsset> {
        try {
            const response = await this.client.get(`/space/assets/${file_name}`, {
                params: {
                    space_uid
                }
            });
            return response.data as GarchiAsset;
        } catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async getPage(params: GetPageParams) : Promise<GarchiPage> {
        try {
            const response = await this.client.post(`/page`, params);
            return response.data as GarchiPage;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async createOrUpdateSectionTemplates(params: CreateOrUpdateSectionTemplateParams) : Promise<string> {
        try {
            const response = await this.client.post(`/section_template`, params);
            return response.data as string;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async addPage(params: CreatePageRequest) : Promise<CreatePageResponse>
    {
        try {
            const response = await this.client.post(`/space/${params.space_uid}/create_page`, {
                title: params.title,
                path: params.path,
                description: params.description,
            })
            return response.data as CreatePageResponse;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async addBlankSectionToPage(params: BlankSectionRequest) : Promise<BlankSectionResponse>
    {
        try {
            const response = await this.client.post('/page/add_blank_section', {
                section_template_id: params.section_template_id,
                parent_id: params.parent_id,
                page_id: params.page_id,
            })
            return response.data as BlankSectionResponse;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    /** Every page of a space, whether it is live, and whether it has unpublished changes. */
    async listPagesWithStatus(params: ListManagedPagesParams): Promise<ListResponse<ManagedPage>> {
        const { space_uid, ...query } = params;
        return this.send("get", this.spaceUrl(space_uid, "pages", "status"), { params: query });
    }

    /**
     * A page as it is being edited, with every field of every section,
     * including the empty ones. Use {@link getPage} for what the live site shows.
     */
    async getPageForEditing(params: GetPageForEditingParams): Promise<ManagedPageWithSections> {
        const { space_uid, page_id, ...query } = params;
        return (await this.send<{ data: ManagedPageWithSections }>("get", this.spaceUrl(space_uid, "pages", page_id), { params: query })).data;
    }

    /** Change the details of a page. The live site changes when the page is published. */
    async updatePage(params: UpdatePageParams): Promise<ManagedPage> {
        const { space_uid, page_id, ...body } = params;
        return (await this.send<{ data: ManagedPage }>("post", this.spaceUrl(space_uid, "pages", page_id, "update"), { body })).data;
    }

    /** Put a page live with all of its changes. This changes the live site straight away. */
    async publishPage(params: PageRef): Promise<ManagedPage> {
        return (await this.send<{ data: ManagedPage }>("post", this.spaceUrl(params.space_uid, "pages", params.page_id, "publish"))).data;
    }

    /** Add a section to a page, and fill it in the same request if you like. */
    async addSection(params: AddSectionParams): Promise<ManagedSection> {
        const { space_uid, page_id, ...body } = params;
        return (await this.send<{ data: ManagedSection }>("post", this.spaceUrl(space_uid, "pages", page_id, "sections"), { body })).data;
    }

    /** Change the content of a section. Only the fields sent change. */
    async updateSectionContent(params: UpdateSectionContentParams): Promise<ManagedSection> {
        const { space_uid, page_id, section_id, ...body } = params;
        return (await this.send<{ data: ManagedSection }>("post", this.spaceUrl(space_uid, "pages", page_id, "sections", section_id, "content"), { body })).data;
    }

    /** Move a section among the sections next to it. */
    async moveSection(params: MoveSectionParams): Promise<ManagedSection> {
        const { space_uid, page_id, section_id, ...body } = params;
        return (await this.send<{ data: ManagedSection }>("post", this.spaceUrl(space_uid, "pages", page_id, "sections", section_id, "move"), { body })).data;
    }

    /**
     * Delete a section with everything inside it.
     *
     * @returns A message saying what happened.
     */
    async deleteSection(params: SectionRef): Promise<string> {
        return (await this.send<{ message: string }>("post", this.spaceUrl(params.space_uid, "pages", params.page_id, "sections", params.section_id, "delete"))).message;
    }

    /**
     * Add one section template and leave the others as they are.
     * {@link createOrUpdateSectionTemplates} replaces the whole set.
     */
    async createSectionTemplate(params: CreateSectionTemplateParams): Promise<ManagedSectionTemplate> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: ManagedSectionTemplate }>("post", this.spaceUrl(space_uid, "section_templates"), { body })).data;
    }

    /** Change one field of a section template, for every section built from it. */
    async updateSectionTemplateProp(params: UpdateSectionTemplatePropParams): Promise<ManagedSectionTemplate> {
        const { space_uid, section_template_id, prop_id, ...body } = params;
        return (await this.send<{ data: ManagedSectionTemplate }>("post", this.spaceUrl(space_uid, "section_templates", section_template_id, "props", prop_id, "update"), { body })).data;
    }
}

export default Headless;
