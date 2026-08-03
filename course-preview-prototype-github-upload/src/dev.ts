import { suppressConsoleWarnings } from "./utilities/consoleUtils.ts";

if (import.meta.env.MODE === "development") {
  // do not install MSW when launching through CMP
  if (import.meta.env.BASE_URL === "/") {
    const { worker } = await import("../mocks/browser.ts");
    await worker.start();
  }

  await import("./axe.ts");

  if (!document.location.search) {
    // using MTPPZ97NZB5D course from QA
    document.location.search =
      "?snapshotId=204465&id=43891916&eISBN=9798214027715";
  }

  // suppress Emotion.js warnings that are not relevant in the slightest
  // https://github.com/storybookjs/storybook/issues/18103
  suppressConsoleWarnings("The pseudo class");
}
