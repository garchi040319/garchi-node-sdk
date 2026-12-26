import { ContentCheck, ContentCheckList, ContentCheckRef, ContentCheckWithDifferences, ListContentChecksParams, RunContentCheckParams, UpdateContentCheckParams } from "../../types";
import APIClient from "../APIClient";

/**
 * Checks that compare a web page or a file with the content of a space, and
 * show where they disagree. On the Basic plan and above.
 */
class ContentChecks extends APIClient {

    /** The latest check of each source, and how many runs are left this month. */
    async list(params: ListContentChecksParams): Promise<ContentCheckList> {
        const { space_uid, ...query } = params;
        return this.send("get", this.spaceUrl(space_uid, "content_checks"), { params: query });
    }

    /** Start a check. It runs in the background: {@link get} it until its status is no longer `pending`. */
    async run(params: RunContentCheckParams): Promise<ContentCheck> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: ContentCheck }>("post", this.spaceUrl(space_uid, "content_checks"), { body })).data;
    }

    /** A check with every difference it found. */
    async get(params: ContentCheckRef): Promise<ContentCheckWithDifferences> {
        return (await this.send<{ data: ContentCheckWithDifferences }>("get", this.spaceUrl(params.space_uid, "content_checks", params.check_id))).data;
    }

    /** Ignore or restore differences, or save the checked web page as an asset. Changes no page or item. */
    async update(params: UpdateContentCheckParams): Promise<ContentCheckWithDifferences> {
        const { space_uid, check_id, ...body } = params;
        return (await this.send<{ data: ContentCheckWithDifferences }>("post", this.spaceUrl(space_uid, "content_checks", check_id, "update"), { body })).data;
    }
}

export default ContentChecks;
