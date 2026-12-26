import { EditImageParams, GenerateImageParams, ListAssetsParams, ManagedAsset, PaginatedResponse, UploadAssetParams } from "../../types";
import APIClient from "../APIClient";

/** The media library of a space. */
class Asset extends APIClient {

    /** The files of a space, newest first. */
    async list(params: ListAssetsParams): Promise<PaginatedResponse<ManagedAsset>> {
        const { space_uid, ...query } = params;
        return this.send("get", this.spaceUrl(space_uid, "assets"), { params: query });
    }

    /** Upload a file. Images, PDFs and Office files up to 35 MB, TXT and CSV files up to 5 MB. */
    async upload(params: UploadAssetParams): Promise<ManagedAsset> {
        const body = new FormData();
        const name = params.name ?? ("name" in params.file ? params.file.name : undefined);

        if (name === undefined) {
            body.append("file", params.file);
        } else {
            body.append("file", params.file, name);
            body.append("name", name);
        }

        if (params.agent_description !== undefined) {
            body.append("agent_description", params.agent_description);
        }

        return (await this.send<{ data: ManagedAsset }>("post", this.spaceUrl(params.space_uid, "assets"), { body })).data;
    }

    /** Save an edited copy of an image. The original is not changed. Part of Garchi Pro. */
    async editImage(params: EditImageParams): Promise<ManagedAsset> {
        const { space_uid, asset_id, ...body } = params;
        return (await this.send<{ data: ManagedAsset }>("post", this.spaceUrl(space_uid, "assets", asset_id, "edit"), { body })).data;
    }

    /** Create an image with AI and save it as an asset. Counts towards the AI images of the plan, and can take a minute. */
    async generateImage(params: GenerateImageParams): Promise<ManagedAsset> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: ManagedAsset }>("post", this.spaceUrl(space_uid, "images", "generate"), { body })).data;
    }
}

export default Asset;
