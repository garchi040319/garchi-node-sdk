import { CreateSocialPostParams, ListResponse, ListSocialPostsParams, SocialChannelList, SocialPost, SocialPostRef, UpdateSocialPostParams, UpdateSocialPostResult } from "../../types";
import APIClient from "../APIClient";

/**
 * Social posts, as drafts and requests for approval. A person approves,
 * schedules and publishes them in the Garchi dashboard.
 */
class Social extends APIClient {

    /** The connected channels of a space, and how many publishes its plan has left. */
    async listChannels(space_uid: string): Promise<SocialChannelList> {
        return this.send("get", this.spaceUrl(space_uid, "social", "channels"));
    }

    /** The posts of a space, newest first. */
    async listPosts(params: ListSocialPostsParams): Promise<ListResponse<SocialPost>> {
        const { space_uid, ...query } = params;
        return this.send("get", this.spaceUrl(space_uid, "social", "posts"), { params: query });
    }

    async getPost(params: SocialPostRef): Promise<SocialPost> {
        return (await this.send<{ data: SocialPost }>("get", this.spaceUrl(params.space_uid, "social", "posts", params.post_id))).data;
    }

    /** Create a post as a draft. Nothing is sent to a social network. */
    async createPost(params: CreateSocialPostParams): Promise<SocialPost> {
        const { space_uid, ...body } = params;
        return (await this.send<{ data: SocialPost }>("post", this.spaceUrl(space_uid, "social", "posts"), { body })).data;
    }

    /** Change a post that has not gone out yet. Changing an approved post withdraws its approval. */
    async updatePost(params: UpdateSocialPostParams): Promise<UpdateSocialPostResult> {
        const { space_uid, post_id, ...body } = params;
        return this.send("post", this.spaceUrl(space_uid, "social", "posts", post_id, "update"), { body });
    }

    /** Mark a post as ready for a person to approve in the dashboard. */
    async requestApproval(params: SocialPostRef): Promise<SocialPost> {
        return (await this.send<{ data: SocialPost }>("post", this.spaceUrl(params.space_uid, "social", "posts", params.post_id, "request_approval"))).data;
    }
}

export default Social;
