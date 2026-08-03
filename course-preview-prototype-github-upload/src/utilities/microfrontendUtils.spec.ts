import { loadRemote, registerRemotes } from "@module-federation/runtime";

import { HttpService } from "../services/httpService.ts";
import { importRemote } from "./microfrontendUtils.ts";

vi.unmock("./microfrontendUtils.ts");
vi.mock("@module-federation/runtime", () => ({
  loadRemote: vi.fn().mockResolvedValue({ default: () => null }),
  registerRemotes: vi.fn(),
}));
vi.mock("../services/httpService.ts", () => ({
  HttpService: {
    get: vi.fn(),
  },
}));

describe("microfrontend utilities", () => {
  it("registers Assessment UI as an ESM remote before loading a component", async () => {
    vi.spyOn(Date, "now").mockReturnValue(12345);
    vi.mocked(HttpService.get).mockReturnValue({
      json: vi.fn().mockResolvedValue({ hash: "remote-hash" }),
    } as unknown as ReturnType<typeof HttpService.get>);

    const remote = await importRemote("AssessmentUI", "AssessmentUiComponent");

    expect(HttpService.get).toHaveBeenCalledWith(
      "/assessment-ui/remoteEntryHash.json?v=12345",
      {
        context: {
          errorDescription: "fetch microfrontend data",
        },
      },
    );
    expect(registerRemotes).toHaveBeenCalledWith([
      {
        name: "AssessmentUI",
        entry: "/assessment-ui/remoteEntry.js?v=remote-hash",
        type: "module",
      },
    ]);
    expect(loadRemote).toHaveBeenCalledWith(
      "AssessmentUI/AssessmentUiComponent",
    );
    expect(remote).toEqual({ default: expect.any(Function) });
  });
});
