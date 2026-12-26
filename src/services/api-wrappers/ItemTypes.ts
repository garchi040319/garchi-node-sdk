import { CreateItemTypeParams, ItemType } from "../../types";
import APIClient from "../APIClient";

/** The blueprints for the kinds of items in a space, such as a product or an event. */
class ItemTypes extends APIClient {

    async list(space_uid: string): Promise<ItemType[]> {
        return (await this.send<{ data: ItemType[] }>("get", this.spaceUrl(space_uid, "item_types"))).data;
    }

    async create(params: CreateItemTypeParams): Promise<ItemType> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: ItemType }>("post", this.spaceUrl(space_uid, "item_types"), { body })).data;
    }
}

export default ItemTypes;
