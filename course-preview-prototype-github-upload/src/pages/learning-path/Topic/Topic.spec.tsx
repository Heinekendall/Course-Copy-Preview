import type { ReactVirtualizer, VirtualItem } from "@tanstack/react-virtual";
import { fireEvent, render, screen, within } from "@testing-library/react";

import type { GroupNode } from "../../../api/nb/service/nextbook/nodesQuery.ts";
import defaultPreloadedState from "../../../store/__fixtures__/stateSnapshot.json";
import { WorkflowSelectors } from "../../../store/workflow/workflow.ts";
import type { AppState } from "../../../types/reduxTypes.ts";
import {
  getHelpers,
  updateObjectByPaths,
} from "../../../utilities/testUtils.tsx";
import VirtualizerContext from "../OutlineView/OutlineView.context.ts";
import Topic from "./Topic.tsx";

const visibleTopicId = 70000001;
const hiddenTopicId = 70000002;
const visibleActivityId = 60000001;
const visibleActivityRefId = "phleb-60000001";
const visibleTopicActivityIds = [
  60000001, 60000002, 60000003, 60000004, 60000005, 60000006,
];
const hiddenTopicActivityIds = [60000007, 60000008];

const hiddenTopicActivityUpdates = Object.fromEntries(
  hiddenTopicActivityIds.map((activityId) => [
    `workflow.nodes.activities.${activityId}.visibleToStudent`,
    false,
  ]),
);

function getPreloadedState(updates: Record<string, unknown> = {}) {
  return updateObjectByPaths(defaultPreloadedState as AppState, updates);
}

function getTopicButton(topic: GroupNode) {
  return screen.getByRole("button", {
    name: new RegExp(topic.name),
  });
}

function renderTopic({
  depth = 1,
  isParentHidden,
  item,
  stateUpdates = {},
  topicId = visibleTopicId,
  virtualizer,
}: {
  depth?: number;
  isParentHidden?: boolean;
  item?: VirtualItem;
  stateUpdates?: Record<string, unknown>;
  topicId?: number;
  virtualizer?: ReactVirtualizer<HTMLDivElement, Element>;
} = {}) {
  const preloadedState = getPreloadedState(stateUpdates);
  const topic = WorkflowSelectors.getNodes(preloadedState).topics[
    topicId
  ] as GroupNode;
  const { store, wrapper } = getHelpers({ preloadedState });
  const element = (
    <Topic
      depth={depth}
      isParentHidden={isParentHidden}
      item={item}
      topic={topic}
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

  return { store, topic };
}

describe("Topic component", () => {
  beforeEach(() => {
    document.location.pathname = "/";
    document.location.search = "?snapshotId=217422&eISBN=9798214120959";
  });

  it("renders a collapsed topic with controls and visible child count", () => {
    const { topic } = renderTopic();

    expect(
      screen.getByRole("checkbox", {
        name: `Folder ${topic.name}. Check to select for bulk actions`,
      }),
    ).not.toBeChecked();
    expect(getTopicButton(topic)).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText(topic.name)).toBeVisible();
    expect(screen.getByText("6 activities")).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Folder Context Menu" }),
    ).toBeVisible();
    expect(
      screen.queryByText("Chapter 01 Concept Check 1: Areas of a Hospital"),
    ).not.toBeInTheDocument();
  });

  it("expands a topic and renders sorted child nodes", () => {
    const { store, topic } = renderTopic();

    fireEvent.click(getTopicButton(topic));

    expect(
      WorkflowSelectors.getTopicsExpandCollapse(store.getState())[topic.id],
    ).toBeTrue();
    expect(getTopicButton(topic)).toHaveAttribute("aria-expanded", "true");

    const nestedList = screen.getByRole("list", {
      name: topic.name,
    });

    expect(
      within(nestedList).getByText(
        "Chapter 01 Concept Check 1: Areas of a Hospital",
      ),
    ).toBeVisible();
  });

  it("uses expand-all state when topic-specific state is unset", () => {
    const { topic } = renderTopic({
      stateUpdates: {
        "workflow.isExpandAll": true,
      },
    });

    expect(getTopicButton(topic)).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText("Chapter 01 Concept Check 1: Areas of a Hospital"),
    ).toBeVisible();
  });

  it("renders a hidden-activities message when an expanded top-level topic has only hidden children", () => {
    renderTopic({
      stateUpdates: {
        ...hiddenTopicActivityUpdates,
        [`workflow.topicsExpandCollapse.${hiddenTopicId}`]: true,
      },
      topicId: hiddenTopicId,
    });

    expect(screen.getByText("0 activities")).toBeVisible();
    expect(
      screen.getByText(/All activities in this section are hidden/),
    ).toBeVisible();
    expect(screen.getByText("Show Hidden")).toBeVisible();
  });

  it("renders the default empty message for nested topics without visible children", () => {
    renderTopic({
      depth: 2,
      stateUpdates: {
        ...hiddenTopicActivityUpdates,
        [`workflow.topicsExpandCollapse.${hiddenTopicId}`]: true,
      },
      topicId: hiddenTopicId,
    });

    expect(screen.getByText("This container is empty")).toBeVisible();
  });

  it("renders a filter empty message when activity filters hide the expanded topic children", () => {
    renderTopic({
      stateUpdates: {
        "workflow.currentActivityFilters": ["gradable"],
        [`workflow.topicsExpandCollapse.${visibleTopicId}`]: true,
        ...Object.fromEntries(
          visibleTopicActivityIds.map((activityId) => [
            `workflow.nodes.meta.${activityId}.visibleByActivityFilter`,
            false,
          ]),
        ),
      },
    });

    expect(
      screen.getByText(
        /All activities in this section are hidden as a result of the current filter/,
      ),
    ).toBeVisible();
  });

  it("renders hidden children when hidden items are shown", () => {
    renderTopic({
      stateUpdates: {
        ...hiddenTopicActivityUpdates,
        "workflow.showHiddenItems": true,
        [`workflow.topicsExpandCollapse.${hiddenTopicId}`]: true,
      },
      topicId: hiddenTopicId,
    });

    expect(screen.getByText("2 activities")).toBeVisible();
    expect(
      screen.getByText("Chapter 01 PowerPoints: Introduction to Phlebotomy"),
    ).toBeVisible();
    expect(
      screen.getByText("Chapter 01 Flashcards Introduction to Phlebotomy"),
    ).toBeVisible();
  });

  it("updates topic selection through the topic checkbox", () => {
    const { store, topic } = renderTopic();

    fireEvent.click(
      screen.getByRole("checkbox", {
        name: `Folder ${topic.name}. Check to select for bulk actions`,
      }),
    );

    const nodes = WorkflowSelectors.getNodes(store.getState());

    expect(nodes.meta[topic.id].isChecked).toBeTrue();
    expect(nodes.meta[visibleActivityId].isChecked).toBeTrue();
  });

  it("renders career skills copy when skills tagging is enabled and visible activities have competency tags", () => {
    renderTopic({
      stateUpdates: {
        "snapshot.cgiAdditionalFlags.careerReadinessFeatures": [
          "skillsTagging",
        ],
        [`careerReadiness.tagsByActivity.${visibleActivityRefId}`]: {
          tags: ["career-readiness"],
        },
      },
    });

    expect(
      screen.getByText("6 activities | Career Skills included"),
    ).toBeVisible();
  });

  it("omits the folder visibility action when the parent is hidden", () => {
    renderTopic({ isParentHidden: true });

    fireEvent.click(
      screen.getByRole("button", { name: "Folder Context Menu" }),
    );

    expect(
      screen.getByRole("menuitem", { name: "Edit folder details" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("menuitem", { name: "Hide folder from students" }),
    ).not.toBeInTheDocument();
  });

  it("omits the add-folder action at the maximum nesting depth", () => {
    renderTopic({ depth: 3 });

    fireEvent.click(
      screen.getByRole("button", { name: "Folder Context Menu" }),
    );

    expect(
      screen.getByRole("menuitem", { name: "Add activity to folder" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("menuitem", { name: "Add folder to folder" }),
    ).not.toBeInTheDocument();
  });

  it("renders virtualized item attributes and registers the measurement ref", () => {
    const measureElement = vi.fn();
    const virtualizer = {
      measureElement,
      options: { count: 9 },
    } as unknown as ReactVirtualizer<HTMLDivElement, Element>;

    renderTopic({
      item: { index: 2 } as VirtualItem,
      virtualizer,
    });

    const listItem = screen.getByRole("listitem");

    expect(listItem).toHaveAttribute("aria-posinset", "3");
    expect(listItem).toHaveAttribute("aria-setsize", "9");
    expect(listItem).toHaveAttribute("data-index", "2");
    expect(measureElement).toHaveBeenCalledWith(listItem);
  });
});
