import http from "http";
import type { AddressInfo } from "net";
import MockAdapter from "axios-mock-adapter";
import GarchiCMS from "../src/services/GarchiCMS";

// Mocked, or served from this machine: these tests never reach the network or a real account.
const client = new GarchiCMS({ api_key: "test-key" }) as any;

/** module, method, argument, HTTP method, address, and the query (GET) or body (POST) it must send. */
const calls: Array<[string, string, unknown, string, string, Record<string, unknown>]> = [
  ["headless", "listPagesWithStatus", {"space_uid": "space-1", "size": 10}, "GET", "/space/space-1/pages/status", {"size": "10"}],
  ["headless", "addSection", {"space_uid": "space-1", "page_id": "00000000-0000-0000-0000-000000000101", "section_template": "Hero", "position": 0, "fields": {"title": "First", "image": "00000000-0000-0000-0000-000000000121", "layout": "left"}}, "POST", "/space/space-1/pages/00000000-0000-0000-0000-000000000101/sections", {"section_template": "Hero", "position": 0, "fields": {"title": "First", "image": "00000000-0000-0000-0000-000000000121", "layout": "left"}}],
  ["headless", "updateSectionContent", {"space_uid": "space-1", "page_id": "00000000-0000-0000-0000-000000000101", "section_id": "00000000-0000-0000-0000-000000000113", "fields": {"title": "Changed", "image": null}}, "POST", "/space/space-1/pages/00000000-0000-0000-0000-000000000101/sections/00000000-0000-0000-0000-000000000113/content", {"fields": {"title": "Changed", "image": null}}],
  ["headless", "moveSection", {"space_uid": "space-1", "page_id": "00000000-0000-0000-0000-000000000101", "section_id": "00000000-0000-0000-0000-000000000113", "position": 0}, "POST", "/space/space-1/pages/00000000-0000-0000-0000-000000000101/sections/00000000-0000-0000-0000-000000000113/move", {"position": 0}],
  ["headless", "getPageForEditing", {"space_uid": "space-1", "page_id": "00000000-0000-0000-0000-000000000101", "language_id": "fr"}, "GET", "/space/space-1/pages/00000000-0000-0000-0000-000000000101", {"language_id": "fr"}],
  ["headless", "publishPage", {"space_uid": "space-1", "page_id": "00000000-0000-0000-0000-000000000101"}, "POST", "/space/space-1/pages/00000000-0000-0000-0000-000000000101/publish", {}],
  ["headless", "updatePage", {"space_uid": "space-1", "page_id": "00000000-0000-0000-0000-000000000101", "title": "New title", "json_ld": null}, "POST", "/space/space-1/pages/00000000-0000-0000-0000-000000000101/update", {"title": "New title", "json_ld": null}],
  ["headless", "deleteSection", {"space_uid": "space-1", "page_id": "00000000-0000-0000-0000-000000000101", "section_id": "00000000-0000-0000-0000-000000000113"}, "POST", "/space/space-1/pages/00000000-0000-0000-0000-000000000101/sections/00000000-0000-0000-0000-000000000113/delete", {}],
  ["headless", "createSectionTemplate", {"space_uid": "space-1", "name": "Banner", "props": [{"key": "side", "type": "select", "allowed_values": "left,right", "show_as": "buttons"}]}, "POST", "/space/space-1/section_templates", {"name": "Banner", "props": [{"key": "side", "type": "select", "allowed_values": "left,right", "show_as": "buttons"}]}],
  ["headless", "updateSectionTemplateProp", {"space_uid": "space-1", "section_template_id": "00000000-0000-0000-0000-000000000111", "prop_id": "00000000-0000-0000-0000-000000000112", "key": "heading"}, "POST", "/space/space-1/section_templates/00000000-0000-0000-0000-000000000111/props/00000000-0000-0000-0000-000000000112/update", {"key": "heading"}],
  ["dataItem", "listWithStatus", {"space_uid": "space-1", "search": "oak", "status": "not_live"}, "GET", "/space/space-1/items/status", {"search": "oak", "status": "not_live"}],
  ["dataItem", "createDraft", {"space_uid": "space-1", "name": "Lamp", "categories": [100], "price": 19.5, "stock": 0, "item_type_id": 1, "parent_id": 10}, "POST", "/space/space-1/items", {"name": "Lamp", "categories": [100], "price": 19.5, "stock": 0, "item_type_id": 1, "parent_id": 10}],
  ["dataItem", "updateDraft", {"space_uid": "space-1", "item_id": 10, "one_liner": "Solid", "sku": null}, "POST", "/space/space-1/items/10/update", {"one_liner": "Solid", "sku": null}],
  ["dataItem", "setImages", {"space_uid": "space-1", "item_id": 10, "main_image_asset_id": "00000000-0000-0000-0000-000000000121", "other_image_asset_ids": []}, "POST", "/space/space-1/items/10/images", {"main_image_asset_id": "00000000-0000-0000-0000-000000000121", "other_image_asset_ids": []}],
  ["dataItem", "publish", {"space_uid": "space-1", "item_id": 10}, "POST", "/space/space-1/items/10/publish", {}],
  ["dataItem", "getForEditing", {"space_uid": "space-1", "item_id": 10}, "GET", "/space/space-1/items/10/draft", {}],
  ["asset", "list", {"space_uid": "space-1", "search": "logo", "type": "image"}, "GET", "/space/space-1/assets", {"search": "logo", "type": "image"}],
  ["asset", "editImage", {"space_uid": "space-1", "asset_id": "01a2afe0-a3d9-770e-a921-4683d61538ce", "crop": {"x": 0, "y": 0, "width": 5, "height": 5}}, "POST", "/space/space-1/assets/01a2afe0-a3d9-770e-a921-4683d61538ce/edit", {"crop": {"x": 0, "y": 0, "width": 5, "height": 5}}],
  ["asset", "generateImage", {"space_uid": "space-1", "prompt": "A coat", "orientation": "square"}, "POST", "/space/space-1/images/generate", {"prompt": "A coat", "orientation": "square"}],
  ["social", "listChannels", "space-1", "GET", "/space/space-1/social/channels", {}],
  ["social", "createPost", {"space_uid": "space-1", "body": "New", "channel_ids": ["00000000-0000-0000-0000-000000000131"], "media": [{"source": "space_asset", "id": "00000000-0000-0000-0000-000000000121", "alt_text": "x"}], "source_type": "data_item", "source_id": 10}, "POST", "/space/space-1/social/posts", {"body": "New", "channel_ids": ["00000000-0000-0000-0000-000000000131"], "media": [{"source": "space_asset", "id": "00000000-0000-0000-0000-000000000121", "alt_text": "x"}], "source_type": "data_item", "source_id": 10}],
  ["social", "updatePost", {"space_uid": "space-1", "post_id": "01a2afe0-a3eb-7a7e-ba0c-6255b5cc08af", "body": "Newer", "media": []}, "POST", "/space/space-1/social/posts/01a2afe0-a3eb-7a7e-ba0c-6255b5cc08af/update", {"body": "Newer", "media": []}],
  ["social", "requestApproval", {"space_uid": "space-1", "post_id": "01a2afe0-a3eb-7a7e-ba0c-6255b5cc08af"}, "POST", "/space/space-1/social/posts/01a2afe0-a3eb-7a7e-ba0c-6255b5cc08af/request_approval", {}],
  ["social", "getPost", {"space_uid": "space-1", "post_id": "01a2afe0-a3eb-7a7e-ba0c-6255b5cc08af"}, "GET", "/space/space-1/social/posts/01a2afe0-a3eb-7a7e-ba0c-6255b5cc08af", {}],
  ["social", "listPosts", {"space_uid": "space-1", "status": "pending_approval"}, "GET", "/space/space-1/social/posts", {"status": "pending_approval"}],
  ["space", "addLanguage", {"space_uid": "space-1", "language_id": "de"}, "POST", "/space/space-1/languages", {"language_id": "de"}],
  ["space", "listLanguages", "space-1", "GET", "/space/space-1/languages", {}],
  ["space", "addWebhook", {"space_uid": "space-1", "entity": "pages", "url": "https://example.com/hook"}, "POST", "/space/space-1/webhooks", {"entity": "pages", "url": "https://example.com/hook"}],
  ["space", "updateBrandVoice", {"space_uid": "space-1", "guide": "Short.", "answers": {"tones": ["Warm"], "spelling": "british"}}, "POST", "/space/space-1/brand_voice", {"guide": "Short.", "answers": {"tones": ["Warm"], "spelling": "british"}}],
  ["space", "getBrandVoice", "space-1", "GET", "/space/space-1/brand_voice", {}],
  ["space", "getCalendar", {"space_uid": "space-1", "from": "2027-01-01", "to": "2027-01-31", "sources": ["data_item", "page"], "kinds": ["updated"]}, "GET", "/space/space-1/calendar", {"from": "2027-01-01", "to": "2027-01-31", "sources": "data_item,page", "kinds": "updated"}],
  ["itemTypes", "create", {"space_uid": "space-1", "name": "Coat", "fields": [{"label": "Colour", "kind": "choice", "choices": ["Navy"]}, {"label": "Size", "kind": "group", "group_fields": [{"label": "Width", "kind": "number"}]}]}, "POST", "/space/space-1/item_types", {"name": "Coat", "fields": [{"label": "Colour", "kind": "choice", "choices": ["Navy"]}, {"label": "Size", "kind": "group", "group_fields": [{"label": "Width", "kind": "number"}]}]}],
  ["itemTypes", "list", "space-1", "GET", "/space/space-1/item_types", {}],
  ["contentChecks", "run", {"space_uid": "space-1", "url": "https://example.com/a"}, "POST", "/space/space-1/content_checks", {"url": "https://example.com/a"}],
  ["contentChecks", "list", {"space_uid": "space-1"}, "GET", "/space/space-1/content_checks", {}],
  ["contentChecks", "get", {"space_uid": "space-1", "check_id": "00000000-0000-0000-0000-000000000151"}, "GET", "/space/space-1/content_checks/00000000-0000-0000-0000-000000000151", {}],
  ["contentChecks", "update", {"space_uid": "space-1", "check_id": "00000000-0000-0000-0000-000000000151", "ignore": ["f1"]}, "POST", "/space/space-1/content_checks/00000000-0000-0000-0000-000000000151/update", {"ignore": ["f1"]}],
];

describe("Managing the content of a space", () => {
  it.each(calls)("%s.%s sends the request the API expects", async (module, method, argument, verb, url, sent) => {
    const mock = new MockAdapter(client[module].client, { onNoMatch: "throwException" });
    mock.onAny(url).reply(200, { data: { id: "1" }, message: "Done." });

    const result = await client[module][method](argument);
    const request = mock.history[verb.toLowerCase()]![0]!;

    expect(result).toBeDefined();
    // Query values arrive as text, and those left out are not sent.
    const query = JSON.parse(JSON.stringify(request.params ?? {}), (_, value) => (typeof value === "number" ? String(value) : value));
    expect(verb === "GET" ? query : JSON.parse(request.data)).toEqual(sent);
    mock.restore();
  });

  it("throws the error body of the API", async () => {
    const error = { message: "The items allowance is used up.", errors: { limit: ["The items allowance is used up."] } };
    const mock = new MockAdapter(client.dataItem.client);
    mock.onPost("/space/space-1/items").reply(422, error);

    await expect(client.dataItem.createDraft({ space_uid: "space-1", name: "Lamp", categories: [1] })).rejects.toEqual(error);
    mock.restore();
  });

  it("keeps ids from changing the address", async () => {
    const mock = new MockAdapter(client.headless.client, { onNoMatch: "throwException" });
    mock.onGet("/space/a%2Fb/pages/..%2Fc").reply(200, { data: {} });

    await client.headless.getPageForEditing({ space_uid: "a/b", page_id: "../c" });
    mock.restore();
  });

  it("uploads the file itself, not JSON", async () => {
    let type = "";
    let body = Buffer.alloc(0);
    const server = http.createServer(async (request, response) => {
      const chunks: Buffer[] = [];
      for await (const chunk of request) chunks.push(chunk as Buffer);
      type = request.headers["content-type"] ?? "";
      body = Buffer.concat(chunks);
      response.writeHead(201, { "content-type": "application/json" });
      response.end(JSON.stringify({ data: { id: "1", name: "logo.png" } }));
    });
    await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));

    const local = new GarchiCMS({ api_key: "test-key" });
    local.asset.client.defaults.baseURL = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    const asset = await local.asset.upload({ space_uid: "space-1", file: new Blob(["file content"]), name: "logo.png", agent_description: "Our logo" });
    await new Promise((resolve) => server.close(resolve));

    expect(asset.name).toBe("logo.png");
    expect(type).toMatch(/^multipart\/form-data; ?boundary=/);
    expect(body.toString()).toContain('name="file"; filename="logo.png"');
    expect(body.toString()).toContain("file content");
    expect(body.toString()).toContain("Our logo");
  });
});
