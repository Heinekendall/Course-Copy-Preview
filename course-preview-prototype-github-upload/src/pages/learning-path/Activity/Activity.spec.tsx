import type { ReactVirtualizer, VirtualItem } from "@tanstack/react-virtual";
import { fireEvent, render, screen } from "@testing-library/react";

import { GRADABLE, SCORABLE } from "../../../constants/activityConstants.ts";
import defaultPreloadedState from "../../../store/__fixtures__/stateSnapshot.json";
import { WorkflowSelectors } from "../../../store/workflow/workflow.ts";
import type { AppState } from "../../../types/reduxTypes.ts";
import {
  getHelpers,
  updateObjectByPaths,
  waitForQueries,
} from "../../../utilities/testUtils.tsx";
import VirtualizerContext from "../OutlineView/OutlineView.context.ts";
import Activity from "./Activity.tsx";

const gradableActivityId = 60000001;
const practiceActivityId = 60000027;
const takeId = "915e456f-2b30-4f0a-bf87-669c3cac9115";

function getPreloadedState(updates: Record<string, unknown> = {}) {
  return updateObjectByPaths(defaultPreloadedState as AppState, updates);
}

function renderActivity({
  activityId = gradableActivityId,
  depth = 1,
  isParentHidden,
  item,
  stateUpdates = {},
  virtualizer,
}: {
  activityId?: number;
  depth?: number;
  isParentHidden?: boolean;
  item?: VirtualItem;
  stateUpdates?: Record<string, unknown>;
  virtualizer?: ReactVirtualizer<HTMLDivElement, Element>;
} = {}) {
  const preloadedState = getPreloadedState(stateUpdates);
  const activity =
    WorkflowSelectors.getNodes(preloadedState).activities[activityId];
  const { store, wrapper } = getHelpers({
    extraRoutes: [
      { path: "/activity/:activityId/take/:takeId", element: null },
    ],
    preloadedState,
  });
  const element = (
    <Activity
      activity={activity}
      depth={depth}
      isParentHidden={isParentHidden}
      item={item}
    />
  );

  render(
    <ul>
      {virtualizer ? (
        <VirtualizerContext.Provider value={virtualizer}>
          {element}
        </VirtualizerContext.Provider>
      ) : (
        element
      )}
    </ul>,
    { wrapper },
  );

  return { activity, store };
}

describe("Activity component", () => {
  beforeEach(() => {
    document.location.pathname = "/";
    document.location.search = "?snapshotId=217422&eISBN=9798214120959";
  });

  it("renders activity content and summary metadata", () => {
    const { activity } = renderActivity({
      activityId: practiceActivityId,
      stateUpdates: {
        [`workflow.nodes.activities.${practiceActivityId}.startDate`]:
          undefined,
      },
    });

    const title = screen.getByRole("button", {
      name: `Launch ${activity.name} activity`,
    });

    expect(
      screen.getByRole("checkbox", {
        name: `Activity ${activity.name}. Check to select for bulk actions`,
      }),
    ).not.toBeChecked();
    expect(title).toHaveAttribute(
      "aria-describedby",
      [
        `activity-date-${activity.id}`,
        `activity-grading-${activity.id}`,
      ].join(" "),
    );
    expect(screen.getByText(activity.name)).toBeVisible();
    expect(screen.getByLabelText("Assessment")).toBeVisible();
    expect(screen.getByText(/^Due /)).toBeVisible();
    expect(screen.getByText(SCORABLE)).toBeVisible();
  });

  it("renders gradable node info for non-master courses", () => {
    renderActivity();

    expect(screen.getByText(GRADABLE)).toBeVisible();
    expect(screen.getByText("0%")).toBeVisible();
    expect(screen.getByText("submitted")).toBeVisible();
    expect(screen.getByText("12")).toBeVisible();
    expect(screen.getByText("points")).toBeVisible();
  });

  it("hides node info for master courses", () => {
    renderActivity({
      stateUpdates: {
        "snapshot.snapshotData.snapshot.isMaster": true,
      },
    });

    expect(screen.queryByText("submitted")).not.toBeInTheDocument();
    expect(screen.queryByText("points")).not.toBeInTheDocument();
  });

  it("updates activity selection through the activity checkbox", () => {
    const { activity, store } = renderActivity({
      stateUpdates: {
        [`workflow.nodes.meta.${gradableActivityId}.isChecked`]: true,
      },
    });

    const checkbox = screen.getByRole("checkbox", {
      name: `Activity ${activity.name}. Check to select for bulk actions`,
    });

    expect(checkbox).toBeChecked();

    fireEvent.click(checkbox);

    expect(
      WorkflowSelectors.getNodes(store.getState()).meta[activity.id].isChecked,
    ).toBeFalse();
  });

  it("omits the activity visibility action when the parent is hidden", () => {
    renderActivity({ isParentHidden: true });

    fireEvent.click(
      screen.getByRole("button", { name: "Activity Context Menu" }),
    );

    expect(
      screen.getByRole("menuitem", { name: "Preview activity" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("menuitem", { name: "Hide activity from students" }),
    ).not.toBeInTheDocument();
  });

  it("launches MindTap activities with the generated take id from keyboard", async () => {
    const { activity } = renderActivity();

    fireEvent.keyDown(
      screen.getByRole("button", {
        name: `Launch ${activity.name} activity`,
      }),
      { code: "Enter" },
    );

    await waitForQueries();

    await vi.waitFor(() => {
      expect(document.location.pathname).toBe(
        `/activity/${activity.id}/take/${takeId}`,
      );
    });
    expect(document.location.search).toBe(
      "?snapshotId=217422&eISBN=9798214120959",
    );
  });

  it("renders virtualized item attributes and registers the measurement ref", () => {
    const measureElement = vi.fn();
    const virtualizer = {
      measureElement,
      options: { count: 12 },
    } as unknown as ReactVirtualizer<HTMLDivElement, Element>;

    renderActivity({
      item: { index: 4 } as VirtualItem,
      virtualizer,
    });

    const listItem = screen.getByRole("listitem");

    expect(listItem).toHaveAttribute("aria-posinset", "5");
    expect(listItem).toHaveAttribute("aria-setsize", "12");
    expect(listItem).toHaveAttribute("data-index", "4");
    expect(measureElement).toHaveBeenCalledWith(listItem);
  });
});
