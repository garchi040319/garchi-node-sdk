/**
 * Types for managing the content of a space: pages, items, assets, social
 * posts and settings as they are being edited, published or not.
 */
import type { MetaType, PaginateQueryParams, SectionPropType } from "./index";

/** Paging details of a list. */
export interface ListMeta {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
}

export interface ListResponse<T> {
    data: T[];
    meta: ListMeta;
}

/** The body the API sends with an error, which the SDK throws. */
export interface GarchiAPIError {
    message: string;
    /** What is wrong, by field. `limit` means the plan's allowance is used up. */
    errors?: Record<string, string[]>;
    /** The numbers behind a reached plan allowance. */
    plan_limit?: {
        feature: string;
        scope: string;
        period: string | null;
        unit: string;
        used: number | null;
        limit: number;
        plan: string;
        period_ends_on: string | null;
        starter_content_counts: boolean;
    };
}

/* Pages and sections */

export interface PageRef {
    space_uid: string;
    page_id: string;
}

export interface SectionRef extends PageRef {
    section_id: string;
}

/** How the dashboard shows a field. It changes neither its type nor its value. */
export type SectionFieldPresentation =
    | "colour" | "link" | "number" | "toggle" | "phone"
    | "palette" | "multiple" | "buttons"
    | "list";

export interface ManagedPage {
    id: string;
    title: string;
    path: string;
    description: string | null;
    json_ld: string | null;
    agent_description: string | null;
    image: string | null;
    /** Whether the live site serves the page. */
    is_live: boolean;
    /** Whether a live page has changes that are not published yet. */
    has_unpublished_changes: boolean;
    /** The path the page is live at, which differs from `path` while a new one waits to be published. */
    live_path: string | null;
    created_at: string | null;
    updated_at: string | null;
}

export interface ManagedSectionField {
    id: string;
    key: string;
    type: SectionPropType;
    /** The choices of a select, separated by commas. */
    allowed_values: string | null;
    show_as: SectionFieldPresentation | null;
    /** The text, or the URL of a media field. Null when it is empty. */
    value: string | null;
    asset_id: string | null;
    /** The language of the value: the default one while the field has no translation. */
    language_id: string | null;
}

export interface ManagedSection {
    id: string;
    name: string | null;
    section_template_id: string;
    parent_id: string | null;
    /** The place among the sections next to it, starting at 0. */
    position: number;
    /** Every field of the section, including the empty ones. */
    fields: ManagedSectionField[];
}

export interface ManagedSectionWithChildren extends ManagedSection {
    children: ManagedSectionWithChildren[];
}

export interface ManagedPageWithSections extends ManagedPage {
    language_id: string;
    sections: ManagedSectionWithChildren[];
}

export interface ListManagedPagesParams extends PaginateQueryParams {
    space_uid: string;
}

export interface GetPageForEditingParams extends PageRef {
    language_id?: string;
}

/** Only the fields sent change. */
export interface UpdatePageParams extends PageRef {
    title?: string;
    description?: string;
    path?: string;
    json_ld?: string | null;
    agent_description?: string | null;
}

/**
 * Content by field name (or field id). A media field takes an asset id, every
 * other field takes text. Null empties a field.
 */
export type SectionFieldValues = Record<string, string | number | boolean | null>;

/** The template is named by its id or by its name. */
export type AddSectionParams = PageRef & {
    /** Id of the section to put this one inside. */
    parent_id?: string | null;
    /** The place among its neighbours, starting at 0. Left out, it goes last. */
    position?: number;
    fields?: SectionFieldValues;
    language_id?: string;
} & (
    | { section_template_id: string; section_template?: never }
    | { section_template: string; section_template_id?: never }
);

export interface UpdateSectionContentParams extends SectionRef {
    fields: SectionFieldValues;
    language_id?: string;
}

export interface MoveSectionParams extends SectionRef {
    /** The new place, starting at 0. */
    position: number;
}

export interface SectionTemplateFieldInput {
    /** Lowercase letters, numbers and underscores, starting with a letter. */
    key: string;
    type: SectionPropType;
    /** The choices of a select, separated by commas. Required for a select. */
    allowed_values?: string | null;
    show_as?: SectionFieldPresentation | null;
}

export interface CreateSectionTemplateParams {
    space_uid: string;
    name: string;
    description?: string | null;
    agent_description?: string | null;
    props?: SectionTemplateFieldInput[];
}

export interface UpdateSectionTemplatePropParams {
    space_uid: string;
    section_template_id: string;
    prop_id: string;
    key?: string;
    type?: SectionPropType;
    allowed_values?: string | null;
    show_as?: SectionFieldPresentation | null;
}

export interface ManagedSectionTemplate {
    id: string;
    name: string;
    description: string | null;
    agent_description: string | null;
    props: Array<{
        id: string;
        key: string;
        type: SectionPropType;
        allowed_values: string | null;
        show_as: SectionFieldPresentation | null;
    }>;
}

/* Items */

export interface ItemRef {
    space_uid: string;
    item_id: number;
}

export interface ManagedItemImage {
    /** Null for an image that is not in the media library. */
    asset_id: string | null;
    url: string;
}

export interface ManagedItemMeta {
    /** Negative for an entry that gets its permanent id when the changes are published. */
    id: number;
    key: string;
    value: string | null;
    type: MetaType | (string & {}) | null;
}

/** An item in a list. */
export interface ManagedItemSummary {
    item_id: number;
    name: string;
    slug: string | null;
    sku: string | null;
    parent_id: number | null;
    is_live: boolean;
    has_unpublished_changes: boolean;
    scheduled_for_datetime: string | null;
    updated_at: string | null;
}

/** An item as it is being edited, with its unpublished changes. */
export interface ManagedItem extends ManagedItemSummary {
    one_liner: string | null;
    detail_description: string | null;
    agent_description: string | null;
    external_url: string | null;
    price: number | null;
    scratched_price: number | null;
    stock: number | null;
    categories: Array<{ id: number; name: string }>;
    item_type_id: number | null;
    main_image: ManagedItemImage | null;
    other_images: ManagedItemImage[];
    meta: ManagedItemMeta[];
    created_at: string | null;
}

export interface ListManagedItemsParams extends PaginateQueryParams {
    space_uid: string;
    /** Only items whose name contains this text. */
    search?: string;
    status?: "live" | "not_live";
}

interface ManagedItemFields {
    one_liner?: string | null;
    detail_description?: string | null;
    agent_description?: string | null;
    sku?: string | null;
    stock?: number | null;
    price?: number | null;
    scratched_price?: number | null;
    external_url?: string | null;
    item_type_id?: number | null;
    /** Id of the item this one goes inside, in the same space. Null takes it out. */
    parent_id?: number | null;
    /** When Garchi publishes the item, in UTC, as `Y-m-d H:i`, e.g. "2027-01-31 09:30". Null cancels the schedule. */
    scheduled_for_datetime?: string | null;
}

export interface CreateManagedItemParams extends ManagedItemFields {
    space_uid: string;
    name: string;
    categories: number[];
    slug?: string | null;
}

/** Only the fields sent change; null empties one. */
export interface UpdateManagedItemParams extends ManagedItemFields, ItemRef {
    name?: string;
    /** All the categories of the item. They replace the current ones. */
    categories?: number[];
    slug?: string;
}

export interface SetItemImagesParams extends ItemRef {
    /** Null removes the main image. Left out, it stays. */
    main_image_asset_id?: string | null;
    /** All the other images in order, up to 10. They replace the current ones. */
    other_image_asset_ids?: string[];
}

/* Assets */

export type AssetKind = "image" | "video" | "pdf" | "document";

export interface ManagedAsset {
    id: string;
    asset_id: string;
    name: string | null;
    path: string;
    /** The size in words, such as "12.40kB". */
    size: string;
    type: string;
    agent_description: string | null;
}

export interface ListAssetsParams extends PaginateQueryParams {
    space_uid: string;
    /** Only assets whose name contains this text. */
    search?: string;
    type?: AssetKind;
}

export interface UploadAssetParams {
    space_uid: string;
    /** The file. A Blob without a name of its own needs `name`. */
    file: File | Blob;
    /** File name to use, with its extension. */
    name?: string;
    agent_description?: string;
}

export interface EditImageParams {
    space_uid: string;
    asset_id: string;
    /** Name of the new asset. */
    name?: string;
    /** The area to keep, in pixels. */
    crop?: { x: number; y: number; width: number; height: number };
    preset?: "instagram_square" | "instagram_portrait" | "linkedin_landscape" | "facebook_landscape" | "youtube_thumbnail";
    /** From -100 to 100. */
    brightness?: number;
    /** From -100 to 100. */
    contrast?: number;
    filter?: "original" | "black_and_white" | "sepia" | "warm" | "cool";
}

export interface GenerateImageParams {
    space_uid: string;
    /** What the image should show, in up to 200 words. */
    prompt: string;
    orientation: "landscape" | "portrait" | "square";
}

/* Social posts */

export type SocialPostStatus = "draft" | "pending_approval" | "approved" | "scheduled" | "publishing" | "published" | "failed" | "cancelled";

export interface SocialPostRef {
    space_uid: string;
    post_id: string;
}

export interface SocialChannel {
    id: string;
    provider: string;
    provider_name: string;
    name: string;
    type: string | null;
    status: "active" | "needs_reconnect" | "revoked";
    can_publish: boolean;
    status_reason: string | null;
}

/** The publishes the plan includes for the space. Writing posts is never limited. */
export interface PublishingAllowance {
    used: number;
    /** Null when there is no limit. */
    limit: number | null;
    remaining: number | null;
    unlimited: boolean;
    can_publish: boolean;
    resets_on: string | null;
}

export interface SocialChannelList {
    data: SocialChannel[];
    publishing_allowance: PublishingAllowance;
}

export interface SocialPostMedia {
    /** `space_asset` for an asset, `data_item_image` for the main image of an item. */
    source: "space_asset" | "data_item_image";
    /** The asset id, or the item id. */
    id: string;
    alt_text: string | null;
}

export interface SocialPostMediaInput {
    source: "space_asset" | "data_item_image";
    id: string | number;
    alt_text?: string | null;
}

export interface SocialPost {
    id: string;
    status: SocialPostStatus;
    /** Whether a person approved the post as it is now. */
    is_approved: boolean;
    body: string | null;
    source_type: "page" | "data_item" | null;
    source_id: string | null;
    channels: Array<{
        id: string;
        name: string | null;
        delivery_status: "pending" | "publishing" | "published" | "failed" | "skipped";
        url: string | null;
    }>;
    media: SocialPostMedia[];
    approved_at: string | null;
    scheduled_at: string | null;
    published_at: string | null;
    created_at: string | null;
    updated_at: string | null;
}

export interface ListSocialPostsParams extends PaginateQueryParams {
    space_uid: string;
    status?: SocialPostStatus;
}

export interface CreateSocialPostParams {
    space_uid: string;
    body: string;
    /** Ids of the connected channels to post to. */
    channel_ids: string[];
    media?: SocialPostMediaInput[];
    /** What the post is about. */
    source_type?: "page" | "data_item";
    source_id?: string | number;
}

/** Only what is sent changes. */
export interface UpdateSocialPostParams extends SocialPostRef {
    body?: string;
    channel_ids?: string[];
    /** All the media of the post. An empty list removes it. */
    media?: SocialPostMediaInput[];
}

export interface UpdateSocialPostResult {
    data: SocialPost;
    /** True when a person had approved the post and the change took the approval away. */
    approval_withdrawn: boolean;
}

/* Settings of a space */

export interface SpaceLanguage {
    id: string;
    name: string;
}

export interface AddLanguageParams {
    space_uid: string;
    /** Code of the language, such as "fr". */
    language_id: string;
}

export type WebhookEntity = "pages" | "items" | "assets" | "space" | "social";

export interface AddWebhookParams {
    space_uid: string;
    entity: WebhookEntity;
    /** A public https URL. */
    url: string;
}

export interface SpaceWebhook {
    id: number;
    entity: WebhookEntity;
    host: string | null;
}

export interface BrandVoiceAnswers {
    brand_name?: string;
    business?: string;
    audience?: string;
    values?: string;
    avoid?: string;
    examples?: string;
    social?: string;
    conventions?: string;
    /** Up to 6. */
    tones?: Array<"Friendly" | "Professional" | "Confident" | "Warm" | "Playful" | "Calm" | "Bold" | "Inspiring" | "Authoritative" | "Witty" | "Empathetic" | "Straightforward">;
    formality?: "very_formal" | "formal" | "balanced" | "conversational" | "very_conversational";
    spelling?: "british" | "american" | "other";
}

export interface BrandVoice {
    guide: string | null;
    answers: BrandVoiceAnswers;
    updated_at: string | null;
}

/** The guide and the answers each replace the current ones; one left out stays. */
export interface UpdateBrandVoiceParams {
    space_uid: string;
    guide?: string | null;
    answers?: BrandVoiceAnswers | null;
}

export type CalendarSource = "social" | "data_item" | "page";

export type CalendarKind = "scheduled" | "planned" | "published" | "failed" | "updated";

export interface GetCalendarParams {
    space_uid: string;
    /** First day, as `Y-m-d`. */
    from: string;
    /** Last day, as `Y-m-d`, up to 93 days after the first. */
    to: string;
    /** Time zone the days are counted in, such as "Europe/London". Defaults to UTC. */
    timezone?: string;
    sources?: CalendarSource[];
    kinds?: CalendarKind[];
}

export interface CalendarEvent {
    id: string;
    source: CalendarSource;
    kind: CalendarKind;
    title: string;
    status: string;
    at: string;
    /** True for a time without a time zone, exactly as it was entered. */
    floating: boolean;
    channels: string[];
}

export interface CalendarResponse {
    data: CalendarEvent[];
    /** True when there were more events than could be returned. */
    truncated: boolean;
}

/* Item types */

export interface ItemTypeGroupField {
    key: string;
    label: string;
    kind: string;
}

export interface ItemTypeField {
    /** The meta key the value of this field is stored under on an item. */
    key: string;
    label: string;
    kind: string;
    required: boolean;
    help_text: string | null;
    /** The meta type the value is stored as. */
    meta_type: MetaType | (string & {});
    /** The choices of a choice field. */
    choices: string[] | null;
    /** The fields inside a group field. */
    group_fields: ItemTypeGroupField[] | null;
}

export interface ItemType {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    icon: string | null;
    items_count: number;
    fields: ItemTypeField[];
}

export interface ItemTypeFieldInput {
    label: string;
    /** Such as text, number, date, choice or group. */
    kind: string;
    /** Made from the label when left out. */
    key?: string;
    required?: boolean;
    help_text?: string | null;
    choices?: string[];
    group_fields?: Array<{ label: string; kind: string; key?: string }>;
}

/** From your own fields, or from a ready-made template. */
export type CreateItemTypeParams = {
    space_uid: string;
} & (
    | { name: string; fields: ItemTypeFieldInput[]; description?: string | null; icon?: string | null; template?: never }
    | { template: string; name?: string; fields?: never; description?: never; icon?: never }
);

/* Content checks */

export interface ContentCheckRef {
    space_uid: string;
    check_id: string;
}

export interface ContentCheck {
    id: string;
    /** Name of the checked file, or address of the checked page. */
    source: string;
    url: string | null;
    asset_id: string | null;
    /** `pending` while it runs. */
    status: "pending" | "done" | "failed";
    error: string | null;
    summary: string | null;
    relevance: string | null;
    /** Whether the file was replaced after the check. */
    source_changed_since: boolean;
    open_differences: number;
    can_save_page: boolean;
    saved_asset_id: string | null;
    checked_at: string | null;
}

export interface ContentCheckDifference {
    id: string;
    /** `text_changed` when the text in the space was edited since. */
    state: "open" | "ignored" | "text_changed";
    topic: string;
    explanation: string;
    where: string;
    field: string;
    space_says: string;
    source_says: string;
    source_page: number | null;
    /** Exactly where the text is, or null when it no longer exists. */
    target: {
        content_type: "page" | "data_item";
        content_id: string;
        section_id: string | null;
        prop_id: string | null;
        language_id: string | null;
        meta_id: string | null;
        field: string | null;
    } | null;
}

export interface ContentCheckWithDifferences extends ContentCheck {
    differences: ContentCheckDifference[];
}

export interface ContentCheckList {
    data: ContentCheck[];
    /** The runs included each month. `limit` is null when there is no limit. */
    allowance: { used: number; limit: number | null; resets_on: string };
}

export interface ListContentChecksParams {
    space_uid: string;
    /** Only checks of this asset. */
    asset_id?: string;
}

/** One source: a public https page or file, or an asset of the space. */
export type RunContentCheckParams = { space_uid: string } & (
    | { url: string; asset_id?: never }
    | { asset_id: string; url?: never }
);

export interface UpdateContentCheckParams extends ContentCheckRef {
    /** Ids of differences that are fine as they are. */
    ignore?: string[];
    /** Ids of ignored differences to bring back. */
    restore?: string[];
    /** Save the text of the checked web page as an asset. */
    save_page?: boolean;
}
