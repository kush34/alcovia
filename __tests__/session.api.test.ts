import { api } from "@/lib/api";
import { getSession } from "@/features/session/api/session.api";

jest.mock("@/lib/api", () => ({
  api: { get: jest.fn() },
}));

const mockedGet = api.get as jest.Mock;

describe("getSession", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("requests the session detail endpoint and returns its data", async () => {
    const session = {
      id: "ses_01",
      type: "deep_focus",
      timeline: [],
    };
    mockedGet.mockResolvedValueOnce({ data: session });

    await expect(getSession("stu_01", "ses_01")).resolves.toEqual(session);
    expect(mockedGet).toHaveBeenCalledWith(
      "/students/stu_01/sessions/ses_01"
    );
  });

  it("propagates API errors to the caller", async () => {
    mockedGet.mockRejectedValueOnce(new Error("network down"));

    await expect(getSession("stu_01", "ses_01")).rejects.toThrow(
      "network down"
    );
  });
});
