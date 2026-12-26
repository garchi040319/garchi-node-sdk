import MockAdapter from "axios-mock-adapter";
import GarchiCMS from "../src/services/GarchiCMS";

// Any request without a mock fails here: these tests never reach the network or a real account.
const client = new GarchiCMS({ api_key: "test-key" });
const mock = new MockAdapter(client.space.client, { onNoMatch: "throwException" });

describe("Space API Wrapper", () => {
  afterEach(() => {
    mock.reset();
  });

  // The API accepts only POST here, and answers 405 to DELETE.
  it("should delete a space", async () => {
    mock.onPost("/delete/space/space-1").reply(200, { data: "Space details deleted successfully" });

    await expect(client.space.delete("space-1")).resolves.toBe("Space details deleted successfully");
  });
});
