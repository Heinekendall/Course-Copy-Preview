import * as domMatchers from "@testing-library/jest-dom/matchers";
import * as extendedMatchers from "jest-extended";

import { server } from "./mocks/node.ts";
import { suppressConsoleWarnings } from "./src/utilities/consoleUtils.ts";

// suppress Emotion.js warnings that are not relevant in the slightest
// https://github.com/storybookjs/storybook/issues/18103
suppressConsoleWarnings("The pseudo class");
suppressConsoleWarnings("⚠️ React Router Future Flag Warning");

expect.extend(extendedMatchers);
expect.extend(domMatchers);
// Keep component tests isolated from the remote Assessment UI bundle.
vi.mock("./src/utilities/microfrontendUtils.ts");
// OneTrust SDK is loaded via script tag
vi.mock("./src/services/oneTrust.ts");
// happy-dom loads script tags via synchronous workers, and MSW cannot intercept
// requests from child processes, so fully mock these files instead

beforeAll(() => {
  server.listen({
    onUnhandledRequest: "error",
  });

  document.location.search = `?snapshotId=217422&eISBN=9798214120959`;
});
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
