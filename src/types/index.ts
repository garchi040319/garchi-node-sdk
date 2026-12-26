
export interface PaginationLinks {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
}

export interface PaginationMeta {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
        url: string | null;
        label: string;
        page?: number | null;
        active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    links: PaginationLinks;
    meta: PaginationMeta;
}

export interface GetPageParams {
    space_uid: string;         // UID of the space
    slug: string;              // Slug of the page
    lang?: string;             // Optional language code (default: en-US)
    mode?: "draft" | "live";   // Optional mode of the page
}

export type BlankSectionRequest = {
    page_id: string;
    section_template_id: string;
    parent_id?: string;
}

export type BlankSectionResponse = {
    id: string;
    name: string
    description?: string
    parent_id?: string | null
    order: number
    page_id: string
    section_template_id: string

}

export type CreatePageRequest = {
    space_uid: string;
    title: string;
    path: string;
    description: string;
    agent_description?: string;
    json_ld?: string
}

export type CreatePageResponse = {
    id: string;
    title: string;
    path?: string;
    slug?: string;
    agent_description?: string;
    json_ld?: string;
    description: string;
    image?: string;
    created_at?: string;
    last_updated?: string;
    updated_at?: string;
}

export type GarchiPage = {
    id: string
    title: string
    slug: string
    description: string
    agent_description?: string;
    json_ld?: string
    image?: string
    sections: GarchiSection[]
}

// Property Type for Section Template
export type SectionPropType = "text" | "longtext" | "media" | "richtext" | "select" | "date" | "icon_hero" | "icon_lucid";

// Property Interface for Section Template
export interface SectionTemplateProp {
  key: string;                        // Key of the property
  type: SectionPropType;              // Type of the property
  allowed_values?: string;            // Optional: Allowed values (required if type is 'select')
}

// Section Template Interface
export interface SectionTemplate {
  name: string;                       // Name of the section template
  description?: string;  
  agent_description?: string;             // Optional: Description of the section template
  prev_name?: string;                 // Optional: Previous name (for updating existing templates)
  props?: SectionTemplateProp[];
  id?: string;     
}

// API Request Body Interface
export interface CreateOrUpdateSectionTemplateParams {
  space_uid: string;                  // Unique identifier of the space
  section_templates: SectionTemplate[]; // Array of section templates to be created or updated
}


export type GarchiSection = {
    id: string;
    name: string;
    description?: string;
    props: {
        [key: string]: unknown;
    };
    children: GarchiSection[];
    order: number;
}


export type GarchiReviewCreate = {
    item_id: number;
    rating: number;
    review_body: string;
    user_email?: string;
    user_name?: string;
    parent_id?: number;
}

export type GarchiReviewUpdate = {
    review_id: number;
    review_body?: string;
    rating: number;
}


export type GarchiReactionCreate = {
    reaction: string;
    user_identifier: string;
    review_id?: number;
    item_id?: number;
    reaction_for: "review" | "item";
}

export type GarchiReaction = {
    reaction_id: string;
    reaction: string;
    user_identifier: string;
    created_at: string;
    updated_at: string;
}

export type GarchiReview = {
    review_id: number;
    review_body: string;
    rating: number;
    guest: null;
    user: {
        fname: string;
        lname: string;
    };
    item_id: number;
    reviewed_at: string;
    replies?: GarchiReview[];
    reactions?: GarchiReaction[];
}

export type GarchiCategory = {
    id: number;
    name: string;
}

export type GarchiAttributeOption = {
    id: number;
    name: string;
    price: number;
}

export type GarchiAttribute = {
    id: number;
    name: string;
    min: string;
    options: GarchiAttributeOption[];
}


export type GarchiSpace = {
    uid: string
    name: string
    logo_url?: string
    agent_description?: string;
    number_of_items: number
}

export type GarchiSpaceCreate = {
    name: string
    logo?: File
    agent_description?: string;
}

export type GarchiSpaceAPIResponse = PaginatedResponse<GarchiSpace>

export type GarchiItemMeta = {
    id?: number;
    key: string;
    value: string;
    type: string;
}

export type GarchiItem = {
    item_id: number;
    slug: string;
    parent_id?: number | null;  // The item this item is inside, or null when it is on its own
    children_count?: number;  // How many published items are inside this item
    children?: GarchiItem[];  // The published items inside, in order; only with children: "include"
    sku?: string;
    agent_description?: string;
    name: string;
    stock?: number;
    categories: GarchiCategory[];
    price?: number;
    external_link?: string;
    scratched_price?: number | null;
    one_liner?: string;
    description?: string;
    delivery_type?: string;
    main_image?: string;
    other_images?: string[];
    attributes?: GarchiAttribute[];
    space?: GarchiSpace;
    avg_rating?: number | null;
    scheduled_for?: string | null;
    item_meta?: GarchiItemMeta[];
    reactions?: GarchiReaction[];
    created?: string;
    updated?: string;
}

export type GarchiItemAPIResponse = PaginatedResponse<GarchiItem>


export type GarchiCategoryAPIResponse = PaginatedResponse<GarchiCategory>


export type GarchiAsset = {
    id: string;
    path: string;
    size: string;
    type: string;
    agent_description?: string;
}


export type GarchiCMSInitOptions = {
    api_key?: string
    headers?: Record<string, string | number | boolean>;
}

export interface CreateDataItemParams {
    space_uid: string;
    name: string;
    categories: number[];
    sku?: string;
    stock?: number;
    price?: number;
    scratched_price?: number;
    detail_description?: string;
    external_url?: string;
    slug?: string;
    agent_description?: string;
    parent_id?: number;  // Id of the item this one goes inside, in the same space (up to three levels)
}

export interface DeleteDataItemParams {
    item_id: number;
    space_uid: string;
}


export interface UpdateDataItemParams {
    item_id: number;
    space_uid: string;
    name?: string;
    sku?: string;
    stock?: number;
    categories?: number[];
    price?: number;
    scratched_price?: number;
    detail_description?: string;
    external_url?: string;
    /**
     * true publishes the item. For an item that is already published, an
     * update is kept as unpublished changes unless this is true, which
     * publishes them with the update.
     */
    make_public?: boolean;
    slug?: string;
    agent_description?: string;
    parent_id?: number | null;  // Move inside another item of the same space; null takes it out on its own; omit to keep its place
}

/**
 * The result of updating a data item.
 */
export interface UpdateDataItemResult {
    data: string;  // A message saying what happened
    /**
     * For an item that is already published: true when the update was kept
     * as unpublished changes (visitors still see the published item), false
     * when it was published. Absent for an item that is not published.
     */
    has_draft?: boolean;
}


export type MetaType = "string" | "array" | "url" | "object" | "numeric" | "email" | "date" | "color" | "icon_hero" | "icon_lucid";

export interface MetaInfo {
    key: string;
    type: MetaType;
    value: string;
    agent_description?: string;
}

export interface CreateMetaInfoParams {
    item_id: number;
    meta: MetaInfo[];
}


export interface DeleteMetaInfoParams {
    meta_id: number;  // Negative for an entry added in a published item's unpublished changes
    item_id: number;
    space_uid: string;
}


export interface UpdateMetaInfoParams {
    meta_id: number;  // Negative for an entry added in a published item's unpublished changes
    item_id: number;
    key?: string;
    type?: MetaType;  // Already defined as allowed values: string, array, url, object, numeric, email, date
    value?: string;
}

export interface PaginateQueryParams {
    size?: number;  // Number of entries per page
    page?: number;  // Page number
}

export interface ItemsQueryParams extends PaginateQueryParams {
    order_key?: "name" | "price" | "created" | `meta.${string}`;  // Allowed ordering keys
    order_by?: "asc" | "desc";  // Sort order
    reactions?: "include" | "exclude";  // Include or exclude reactions
    description?: "include" | "exclude";  // Include or exclude markdown descriptions
    children?: "include" | "exclude";  // Include the published items inside each item (one level)
}

export interface GetItemsBySpaceParams extends ItemsQueryParams {
    uid: string;  // Required URL parameter for space UID
}


export interface SemanticSearchParams {
    q: string;  // Required search query
    threshold?: number;  // Optional threshold between 0-1 (default 0.5)
    reactions?: "include" | "exclude";  // Include or exclude reactions
    description?: "include" | "exclude";  // Include or exclude markdown description
    children?: "include" | "exclude";  // Include the published items inside each item (one level)
}

export interface GetFeaturedItemsParams {
    reactions?: "include" | "exclude";  // Include or exclude reactions
    description?: "include" | "exclude";  // Include or exclude markdown description
    children?: "include" | "exclude";  // Include the published items inside each item (one level)
}

export interface GetItemParams {
    item: string | number;  // Required: ID or slug of the item
    reactions?: "include" | "exclude";  // Optional: Include or exclude reactions
    children?: "include" | "exclude";  // Optional: Include the published items inside the item (one level)
}

export interface GetItemChildrenParams extends PaginateQueryParams {
    uid: string;  // Required: UID of the space
    item: string | number;  // Required: ID or slug of the parent item
    reactions?: "include" | "exclude";
    description?: "include" | "exclude";
    children?: "include" | "exclude";  // Include the items inside each child as well
}

/** Operators of the item query endpoint. */
export type ItemQueryOperator =
    | "eq" | "ne" | "gt" | "gte" | "lt" | "lte" | "between"
    | "in" | "not_in" | "contains" | "starts_with"
    | "exists" | "not_exists" | "has_all";

/**
 * Item fields, or `meta.<key>` with dots into JSON objects (e.g. `meta.specs.weight`).
 * `parent_id` finds the items inside an item; `not_exists` on it finds items on their own.
 */
export type ItemQueryField =
    | "item_id" | "name" | "slug" | "sku" | "price" | "scratched_price" | "stock"
    | "created" | "updated" | "category" | "type" | "parent_id" | "position"
    | `meta.${string}`;

export interface ItemQueryCondition {
    field: ItemQueryField;
    op: ItemQueryOperator;
    value?: string | number | boolean | Array<string | number | boolean>;  // Not used by exists / not_exists
}

/** A condition, a group where every entry must match, or a group where at least one must. */
export type ItemQueryWhere =
    | ItemQueryCondition
    | { all: ItemQueryWhere[] }
    | { any: ItemQueryWhere[] }
    | ItemQueryWhere[];

export interface ItemQuerySort {
    field: Exclude<ItemQueryField, "category" | "type">;
    direction?: "asc" | "desc";
}

export interface QueryItemsParams extends PaginateQueryParams {
    uid: string;  // Required: UID of the space
    where?: ItemQueryWhere;
    sort?: ItemQuerySort[];  // Up to three fields
    reactions?: "include" | "exclude";
    description?: "include" | "exclude";
    children?: "include" | "exclude";
}

export interface GetAllItemsParams extends ItemsQueryParams {
    search_keyword?: string;  // Optional: Name, slug, or category name
}


export interface FilterItemsBodyParams {
    spaces?: string[];  // Optional: Array of space UIDs
    categories?: number[];  // Optional: Array of category IDs
    priceOrder?: "low-high" | "high-low";  // Optional: Price sorting order
    size?: number;  // Optional: Size of the paginated data chunk
}

export interface FilterItemsParams {
    query?: ItemsQueryParams;  // Query parameters for ordering and reactions
    body: FilterItemsBodyParams;  // Body parameters for filtering by spaces, categories, etc.
}


export type MetaFilterOperator = "equals" | "in" | "like" | "gte" | "lte";

export interface MetaFilter {
    key: string;  // Required: Meta key to filter by
    value: string | number | (string | number)[];  // Required: Value(s) to match
    operator: MetaFilterOperator;  // Required: Operator for matching
}


export interface FilterItemsByMetaBodyParams {
    meta_filters: MetaFilter[];  // Required: Array of meta filters
}

export interface FilterItemsByMetaParams {
    query?: ItemsQueryParams;  // Optional query parameters
    body: FilterItemsByMetaBodyParams;  // Required body parameters
}

export interface GetItemsByIdsBodyParams {
    item_ids: (number | string)[];  // Required: List of item IDs to fetch
}

export interface GetItemsByIdsParams {
    query?: ItemsQueryParams;  // Optional query parameters
    body: GetItemsByIdsBodyParams;  // Required body parameters
}

export interface CreateCategoryParams {
    category: string
    space_uid: string
}

export interface DeleteCategoryParams {
    category_id: number
    space_uid: string
}

export interface UpdateCategoryParams extends CreateCategoryParams {
    category_id: number
}



// Allowed datasets
export type DatasetType = "items" | "categories" | "reviews";

// Allowed fields for each dataset
export type ItemFields = "item_id" | "name" | "slug" | "description" | "categories" | "ratings" | "price" | "created";
export type CategoryFields = "category_id" | "category_name";
export type ReviewFields = "review_id" | "item_id" | "rating" | "review" | "created";

// Allowed conditions
export type ConditionType = "eq" | "gte" | "lte" | "gt" | "lt" | "like" | "in" | "not_eq" | "not_in";

// Logic operators for conditions
export type LogicType = "and" | "or";


export interface CompoundQueryBody {
    dataset: DatasetType;       // Dataset to query (items, categories, reviews)
    fields: string[];           // Fields to filter on (must match allowed fields for the dataset)
    conditions: ConditionType[];// Conditions applied on fields (eq, gte, like, etc.)
    values: (string | number)[];// Values to match against the fields
    logic?: LogicType[];        // Logical operators to combine conditions (and/or)
}

export * from "./manage";
