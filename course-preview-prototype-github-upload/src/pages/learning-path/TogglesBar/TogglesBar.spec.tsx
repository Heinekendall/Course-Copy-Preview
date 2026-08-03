import { fireEvent, render, screen } from "@testing-library/react";

import defaultPreloadedState from "../../../store/__fixtures__/stateSnapshot.json";
import { WorkflowSelectors } from "../../../store/workflow/workflow.ts";
import type { AppState } from "../../../types/reduxTypes.ts";
import {
  getHelpers,
  setMediaQueryMatches,
  updateObjectByPaths,
} from "../../../utilities/testUtils.tsx";
import TogglesBar from "./TogglesBar.tsx";

const rootTopicId = (defaultPreloadedState as AppState).workflow.rootTopicId!;
const filtersButtonName = "Open filters menu";

function getPreloadedState(updates: Record<string, unknown> = {}) {
  return updateObjectByPaths(defaultPreloadedState as AppState, {
    [`workflow.nodes.meta.${rootTopicId}.isChecked`]: false,
    [`workflow.nodes.meta.${rootTopicId}.isIndeterminate`]: false,
    ...updates,
  });
}

function renderTogglesBar(preloadedState = getPreloadedState()) {
  const { store, wrapper } = getHelpers({ preloadedState });

  render(<TogglesBar />, { wrapper });

  return store;
}

describe("TogglesBar component", () => {
  beforeEach(() => {
    setMediaQueryMatches(false);
  });

  it("renders the desktop toolbar controls from workflow state", () => {
    renderTogglesBar();

    expect(screen.getByRole("checkbox", { name: "Select all" })).toBeEnabled();
    expect(
      screen.getByRole("button", { name: "Expand All Folders" }),
    ).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("button", { name: "Show hidden items" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: filtersButtonName }),
    ).toBeEnabled();
    expect(screen.getByText("Filters")).toBeVisible();
    expect(screen.getByText("View")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Outline View" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      screen.getByRole("tab", { name: "Rolling Week View" }),
    ).toHaveAttribute("aria-selected", "false");
  });

  it("updates workflow state from toolbar interactions", () => {
    const store = renderTogglesBar();

    fireEvent.click(screen.getByRole("button", { name: "Show hidden items" }));
    expect(WorkflowSelectors.getShowHiddenItems(store.getState())).toBeTrue();

    fireEvent.click(screen.getByRole("tab", { name: "Rolling Week View" }));
    expect(WorkflowSelectors.getCurrentPane(store.getState())).toBe(
      "rollingWeek",
    );

    fireEvent.click(screen.getByRole("tab", { name: "Outline View" }));
    expect(WorkflowSelectors.getCurrentPane(store.getState())).toBe("outline");

    fireEvent.click(screen.getByRole("button", { name: "Expand All Folders" }));

    expect(WorkflowSelectors.getIsExpandAll(store.getState())).toBeTrue();
    expect(
      screen.getByRole("button", { name: "Collapse All Folders" }),
    ).toHaveTextContent("Collapse All");

    fireEvent.click(
      screen.getByRole("button", { name: "Collapse All Folders" }),
    );

    expect(WorkflowSelectors.getIsExpandAll(store.getState())).toBeFalse();
    expect(
      screen.getByRole("button", { name: "Expand All Folders" }),
    ).toHaveTextContent("Expand All");
  });

  it("reflects alternate hidden-item, pane, and expansion state", () => {
    renderTogglesBar(
      getPreloadedState({
        "workflow.currentPane": "rollingWeek",
        "workflow.isExpandAll": true,
        "workflow.showHiddenItems": true,
      }),
    );

    expect(
      screen.getByRole("button", { name: "Collapse All Weeks" }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("checkbox", { name: "Select all" })).toBeDisabled();
    expect(
      screen.getByRole("button", { name: "Hide hidden items" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Outline View" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    expect(
      screen.getByRole("tab", { name: "Rolling Week View" }),
    ).toHaveAttribute("aria-selected", "true");
  });

  it("disables filters when the root node has selected descendants", () => {
    renderTogglesBar(
      getPreloadedState({
        [`workflow.nodes.meta.${rootTopicId}.isIndeterminate`]: true,
      }),
    );

    expect(
      screen.getByRole("button", { name: filtersButtonName }),
    ).toBeDisabled();
  });

  it("expands and collapses weeks from the rolling week pane", () => {
    const store = renderTogglesBar(
      getPreloadedState({
        "workflow.currentPane": "rollingWeek",
        "workflow.weeks.0.isExpanded": true,
        "workflow.weeks.1.isExpanded": false,
      }),
    );

    fireEvent.click(screen.getByRole("button", { name: "Collapse All Weeks" }));

    expect(
      WorkflowSelectors.getWeeks(store.getState()).every(
        (week) => !week.isExpanded,
      ),
    ).toBeTrue();
    expect(
      screen.getByRole("button", { name: "Expand All Weeks" }),
    ).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(screen.getByRole("button", { name: "Expand All Weeks" }));

    expect(
      WorkflowSelectors.getWeeks(store.getState()).every(
        (week) => week.isExpanded,
      ),
    ).toBeTrue();
  });

  it("renders icon-only controls on mobile layouts", () => {
    setMediaQueryMatches(true);

    renderTogglesBar(
      getPreloadedState({
        "workflow.showHiddenItems": true,
      }),
    );

    expect(screen.queryByText("Collapse All")).not.toBeInTheDocument();
    expect(screen.queryByText("Hide hidden")).not.toBeInTheDocument();
    expect(screen.queryByText("Filters")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Hide hidden items" }),
    ).toBeVisible();
    expect(
      screen.getByRole("button", { name: filtersButtonName }),
    ).toBeVisible();
  });
});
