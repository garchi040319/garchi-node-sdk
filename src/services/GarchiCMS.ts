import { GarchiCMSInitOptions } from "../types";
import Category from "./api-wrappers/Category";
import CompoundQuery from "./api-wrappers/CompoundQuery";
import DataItem from "./api-wrappers/DataItem";
import Headless from "./api-wrappers/Headless";
import Reaction from "./api-wrappers/Reaction";
import Review from "./api-wrappers/Review";
import Space from "./api-wrappers/Space";
import Asset from "./api-wrappers/Asset";
import ContentChecks from "./api-wrappers/ContentChecks";
import ItemTypes from "./api-wrappers/ItemTypes";
import Social from "./api-wrappers/Social";


class GarchiCMS {

    dataItem: DataItem
    category: Category
    space: Space
    review: Review
    headless: Headless
    reaction: Reaction
    compoundQuery: CompoundQuery
    asset: Asset
    contentChecks: ContentChecks
    itemTypes: ItemTypes
    social: Social
    
    constructor(options: GarchiCMSInitOptions) {
        this.dataItem = new DataItem(options)
        this.category = new Category(options)
        this.space = new Space(options)
        this.review = new Review(options)   
        this.headless = new Headless(options)
        this.reaction = new Reaction(options)
        this.compoundQuery = new CompoundQuery(options)
        this.asset = new Asset(options)
        this.contentChecks = new ContentChecks(options)
        this.itemTypes = new ItemTypes(options)
        this.social = new Social(options)
    }

    

    
}

export default GarchiCMS