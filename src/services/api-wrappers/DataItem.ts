

import { CreateDataItemParams, CreateManagedItemParams, CreateMetaInfoParams, DeleteDataItemParams, DeleteMetaInfoParams, FilterItemsByMetaParams, FilterItemsParams, GarchiItem, GarchiItemAPIResponse, GarchiItemMeta, GetAllItemsParams, GetFeaturedItemsParams, GetItemChildrenParams, GetItemParams, GetItemsByIdsParams, GetItemsBySpaceParams, ItemRef, ListManagedItemsParams, ListResponse, ManagedItem, ManagedItemSummary, QueryItemsParams, SemanticSearchParams, SetItemImagesParams, UpdateDataItemParams, UpdateDataItemResult, UpdateManagedItemParams, UpdateMetaInfoParams } from "../../types";
import APIClient from "../APIClient";

class DataItem extends APIClient {


    async create(params: CreateDataItemParams): Promise<GarchiItem> {
        try {
            const response = await this.client.post("/item", params);
            let data = response.data as {
                data: GarchiItem
            }
            return data.data;
        } catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async delete(params: DeleteDataItemParams): Promise<string> {
        try {
            const response = await this.client.post(`/delete/item`, params);
            const data = response.data as {
                data: string
            }
            return data.data;
        } catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }


    /**
     * Update a data item. For an item that is already published, the update
     * is kept as unpublished changes unless `make_public` is true. Use
     * {@link updateWithStatus} to know which happened.
     *
     * @returns A message saying what happened.
     */
    async update(params: UpdateDataItemParams): Promise<string> {
        return (await this.updateWithStatus(params)).data;
    }

    /**
     * Update a data item and learn whether a published item's changes were
     * published or kept as unpublished changes (`has_draft`).
     *
     * Throws the API's error body, such as `{ message }` with status 409 when
     * `make_public` is true but the changes could not be published.
     */
    async updateWithStatus(params: UpdateDataItemParams): Promise<UpdateDataItemResult> {
        try {
            const response = await this.client.post(`/update/item`, params);
            return response.data as UpdateDataItemResult;
        } catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async createMetaInfo(params: CreateMetaInfoParams): Promise<GarchiItemMeta[]> {
        try {
            const response = await this.client.post(`/item_meta`, params);
            const data = response.data as {
                data: GarchiItemMeta[]
            }
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async deleteMetaInfo(params: DeleteMetaInfoParams): Promise<string> {
        try {
            const response = await this.client.post(`/delete/item_meta`, params);
            const data = response.data as {
                data: string
            }
            return data.data;
        } catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async updateMetaInfo(params: UpdateMetaInfoParams): Promise<string> {
        try {
            const response = await this.client.post(`/update/item_meta`, params);
            const data = response.data as {
                data: string
            }
            return data.data;
        } catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async getBySpace(params: GetItemsBySpaceParams): Promise<GarchiItemAPIResponse> {
        try {
            const response = await this.client.get(`/space/${params.uid}/items`, {
                params: params
            });
            const data = response.data as GarchiItemAPIResponse;
            return data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async semanticSearch(params: SemanticSearchParams): Promise<GarchiItem[]> {
        try {
            const response = await this.client.get(`/items/semantic-search`, {
                params: params
            });
            const data = response.data as GarchiItemAPIResponse;
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async featured(params: GetFeaturedItemsParams) : Promise<GarchiItemAPIResponse> {
        try {
            const response = await this.client.get(`/items/featured`, {
                params: params
            });
            const data = response.data as GarchiItemAPIResponse;
            return data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async get(params: GetItemParams): Promise<GarchiItem> {
        try {
            const response = await this.client.get(`/item/${params.item}`, {
                params: params,
            });
            const data = response.data as GarchiItemAPIResponse
            return data.data[0] as GarchiItem;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }


    async getAll(params: GetAllItemsParams): Promise<GarchiItemAPIResponse> {
        try {
            const response = await this.client.get(`/items`, {
                params: params
            });
            const data = response.data as GarchiItemAPIResponse;
            return data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");

        }
    }

    async filter(params: FilterItemsParams) : Promise<GarchiItem[]> {
        try {
            const response = await this.client.post(`/items/filter`, params.body, {
                params: params.query
            });
            const data = response.data as GarchiItemAPIResponse;
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }

    }

    async filterByMeta(params: FilterItemsByMetaParams) : Promise<GarchiItem[]> {
        try {
            const response = await this.client.post(`/items/filter/bymeta`, params.body, {
                params: params.query
            });
            const data = response.data as GarchiItemAPIResponse;
            return data.data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    async getByIds(params: GetItemsByIdsParams) : Promise<GarchiItemAPIResponse> {
        try {
            const response = await this.client.post(`/items/byids`, params.body, {
                params: params.query
            });
            const data = response.data as GarchiItemAPIResponse;
            return data;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    /**
     * Query the published items of a space with conditions on their fields and
     * metadata, including nested JSON values. See the API docs for the operators.
     */
    async query(params: QueryItemsParams): Promise<GarchiItemAPIResponse> {
        try {
            const { uid, ...body } = params;
            const response = await this.client.post(`/space/${uid}/items/query`, body);
            return response.data as GarchiItemAPIResponse;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    /**
     * The published items inside an item (variants of a product, lessons of a
     * course), in their order. The parent itself must be published.
     */
    async getChildren(params: GetItemChildrenParams): Promise<GarchiItemAPIResponse> {
        try {
            const { uid, item, ...query } = params;
            const response = await this.client.get(`/space/${uid}/items/${encodeURIComponent(String(item))}/children`, {
                params: query
            });
            return response.data as GarchiItemAPIResponse;
        }
        catch (error: any) {
            throw error.response?.data || new Error("Network Error");
        }
    }

    /** Every item of a space, published or not, and whether it has unpublished changes. */
    async listWithStatus(params: ListManagedItemsParams): Promise<ListResponse<ManagedItemSummary>> {
        const { space_uid, ...query } = params;
        return this.send("get", this.spaceUrl(space_uid, "items", "status"), { params: query });
    }

    /** An item as it is being edited, with its unpublished changes, published or not. */
    async getForEditing(params: ItemRef): Promise<ManagedItem> {
        return (await this.send<{ data: ManagedItem }>("get", this.spaceUrl(params.space_uid, "items", params.item_id, "draft"))).data;
    }

    /**
     * Create an item that is not live until it is published with
     * {@link publish}, or by its `scheduled_for_datetime`.
     */
    async createDraft(params: CreateManagedItemParams): Promise<ManagedItem> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: ManagedItem }>("post", this.spaceUrl(space_uid, "items"), { body })).data;
    }

    /**
     * Change an item. Only the fields sent change, and null empties one.
     * Changes to a live item wait until it is published.
     */
    async updateDraft(params: UpdateManagedItemParams): Promise<ManagedItem> {
        const { space_uid, item_id, ...body } = params;
        return (await this.send<{ data: ManagedItem }>("post", this.spaceUrl(space_uid, "items", item_id, "update"), { body })).data;
    }

    /** Put an item live with its unpublished changes. */
    async publish(params: ItemRef): Promise<ManagedItem> {
        return (await this.send<{ data: ManagedItem }>("post", this.spaceUrl(params.space_uid, "items", params.item_id, "publish"))).data;
    }

    /**
     * Set the images of an item from image assets of its space. An image the
     * item stops using is deleted from the media library when nothing else uses it.
     */
    async setImages(params: SetItemImagesParams): Promise<ManagedItem> {
        const { space_uid, item_id, ...body } = params;
        return (await this.send<{ data: ManagedItem }>("post", this.spaceUrl(space_uid, "items", item_id, "images"), { body })).data;
    }
}

export default DataItem;
