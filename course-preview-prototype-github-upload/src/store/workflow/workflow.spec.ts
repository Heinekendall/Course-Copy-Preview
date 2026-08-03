import type { UnknownAction } from "@reduxjs/toolkit";
import { DateTime } from "luxon";

import type {
  ActivityNode,
  GroupNode,
} from "../../api/nb/service/nextbook/nodesQuery.ts";
import {
  ACTIVITY_TYPES,
  NODE_TYPES,
} from "../../constants/activityConstants.ts";
import type { NodesMap } from "../../types/types.ts";
import workflowSlice, {
  WorkflowActions,
  WorkflowSelectors,
} from "./workflow.ts";

type WorkflowState = ReturnType<typeof workflowSlice.reducer>;

const initialState = workflowSlice.reducer(undefined, {
  type: "unknown",
} satisfies UnknownAction);

const rootTopicId = 1;

function createActivity(overrides: Partial<ActivityNode> = {}): ActivityNode {
  return {
    id: 100,
    name: "Quiz",
    description: "",
    order: 0,
    visibleToStudent: true,
    isPasswordProtected: false,
    type: NODE_TYPES.ACTIVITY,
    parentId: 10,
    scorable: true,
    isTimed: false,
    manuallyGraded: false,
    activityType: ACTIVITY_TYPES.ASSESSMENT,
    appId: 20,
    appActivityId: 30,
    ...overrides,
  };
}

function createTopic(overrides: Partial<GroupNode> = {}): GroupNode {
  return {
    id: 10,
    name: "Folder",
    description: "",
    order: 0,
    visibleToStudent: true,
    isPasswordProtected: false,
    type: NODE_TYPES.GROUP,
    parentId: rootTopicId,
    ...overrides,
  };
}

function createEmptyMeta(childrenIds: number[] = []) {
  return {
    attributes: {},
    canBeDeleted: true,
    childrenIds,
    isChecked: false,
    isIndeterminate: false,
    metadata: {},
    visibleByActivityFilter: true,
  };
}

function createNodesMap(): NodesMap {
  return {
    topics: {
      10: createTopic({ id: 10 }),
      20: createTopic({ id: 20, name: "Other folder", order: 1 }),
    },
    activities: {
      100: createActivity({ id: 100, parentId: 10, order: 0 }),
      101: createActivity({ id: 101, parentId: 10, order: 1 }),
    },
    meta: {
      [rootTopicId]: createEmptyMeta([10, 20]),
      10: createEmptyMeta([100, 101]),
      20: createEmptyMeta([]),
      100: createEmptyMeta(),
      101: createEmptyMeta(),
    },
  };
}

function createWorkflowState(
  overrides: Partial<WorkflowState> = {},
): WorkflowState {
  return {
    ...initialState,
    rootTopicId,
    nodes: createNodesMap(),
    ...overrides,
  };
}

describe("workflow slice", () => {
  it("includes scrollToActivityId in the initial state", () => {
    expect(initialState.scrollToActivityId).toBeNull();
  });

  it("selects scrollToActivityId from the root state", () => {
    const state = {
      workflow: {
        ...initialState,
        scrollToActivityId: 100,
      },
    };

    expect(WorkflowSelectors.getScrollToActivityId(state)).toBe(100);
  });

  it("clears scrollToActivityId", () => {
    const state = workflowSlice.reducer(
      createWorkflowState({ scrollToActivityId: 100 }),
      WorkflowActions.clearScrollToActivity(),
    );

    expect(state.scrollToActivityId).toBeNull();
  });

  it("expands all folders by clearing individual folder overrides", () => {
    const state = workflowSlice.reducer(
      createWorkflowState({
        isExpandAll: false,
        topicsExpandCollapse: {
          10: false,
          20: true,
        },
      }),
      WorkflowActions.expandAllTopics(),
    );

    expect(state.isExpandAll).toBeTrue();
    expect(state.topicsExpandCollapse).toEqual({});
  });

  it("selects the checked activity count", () => {
    const state = {
      workflow: createWorkflowState({
        nodes: {
          ...createNodesMap(),
          meta: {
            ...createNodesMap().meta,
            100: { ...createEmptyMeta(), isChecked: true },
            101: { ...createEmptyMeta(), isChecked: true },
          },
        },
      }),
    };

    expect(WorkflowSelectors.getCheckedActivityCount(state)).toBe(2);
  });

  it("clears all outline view selection state", () => {
    const state = workflowSlice.reducer(
      createWorkflowState({
        isAnyActivityChecked: true,
        nodes: {
          ...createNodesMap(),
          meta: {
            ...createNodesMap().meta,
            [rootTopicId]: {
              ...createEmptyMeta([10, 20]),
              isIndeterminate: true,
            },
            10: {
              ...createEmptyMeta([100, 101]),
              isChecked: true,
            },
            100: {
              ...createEmptyMeta(),
              isChecked: true,
            },
            101: {
              ...createEmptyMeta(),
              isChecked: true,
            },
          },
        },
      }),
      WorkflowActions.clearOutlineViewSelection(),
    );

    expect(state.isAnyActivityChecked).toBeFalse();
    expect(
      Object.values(state.nodes.meta).every(
        (meta) => !meta.isChecked && !meta.isIndeterminate,
      ),
    ).toBeTrue();
  });

  it("applies preview due dates to matching activities", () => {
    const state = workflowSlice.reducer(
      createWorkflowState(),
      WorkflowActions.applyActivityDueDates([
        { endDate: 2000, id: 100 },
        { endDate: 3000, id: 101 },
        { endDate: 4000, id: 999 },
      ]),
    );

    expect(state.nodes.activities[100].endDate).toBe(2000);
    expect(state.nodes.activities[101].endDate).toBe(3000);
    expect(state.nodes.activities[999]).toBeUndefined();
  });

  it("applies course entry preview dates and rebuilds weeks for the copied section", () => {
    const courseStartDate = DateTime.fromISO("2026-08-03T00:00:00", {
      zone: "America/Denver",
    }).toMillis();
    const courseEndDate = DateTime.fromISO("2026-12-18T23:59:59", {
      zone: "America/Denver",
    }).toMillis();
    const weekFourDueDate = DateTime.fromISO("2026-08-25T04:23:00", {
      zone: "America/Denver",
    }).toMillis();
    const weekSixDueDate = DateTime.fromISO("2026-09-13T19:33:00", {
      zone: "America/Denver",
    }).toMillis();

    const state = workflowSlice.reducer(
      createWorkflowState(),
      WorkflowActions.applyCourseEntryPreviewDates({
        activityDueDates: [
          { endDate: weekFourDueDate, id: 100 },
          { endDate: weekSixDueDate, id: 101 },
          { endDate: 4000, id: 999 },
        ],
        courseEndDate,
        courseStartDate,
      }),
    );

    expect(state.nodes.activities[100].endDate).toBe(weekFourDueDate);
    expect(state.nodes.activities[101].endDate).toBe(weekSixDueDate);
    expect(state.nodes.activities[999]).toBeUndefined();
    expect(state.currentPane).toBe("rollingWeek");
    expect(state.weeks[0].dateRange).toBe("Aug 3 - Aug 9");
    expect(state.weeks.at(-1)?.startDate).toBeLessThanOrEqual(courseEndDate);
    expect(state.weeks.at(-1)?.endDate).toBeGreaterThan(courseEndDate);
    expect(state.weeks[0].isExpanded).toBeFalse();
    expect(state.weeks[3].isExpanded).toBeTrue();
    expect(state.weeks[5].isExpanded).toBeTrue();
  });

  it("sets scrollToActivityId when saveActivity moves an activity to a new parent", () => {
    const previousActivity = createActivity({
      id: 101,
      parentId: 10,
      order: 1,
    });
    const updatedActivity = createActivity({
      id: 101,
      parentId: 20,
      order: 0,
    });

    const state = workflowSlice.reducer(
      createWorkflowState(),
      WorkflowActions.saveActivity.fulfilled(updatedActivity, "request-id", {
        id: 101,
        parentId: 20,
        order: 0,
      }),
    );

    expect(state.scrollToActivityId).toBe(101);
    expect(state.nodes.activities[101]).toEqual(updatedActivity);
    expect(state.toasts).toHaveLength(0);
    expect(previousActivity.parentId).not.toBe(updatedActivity.parentId);
  });

  it("sets scrollToActivityId when saveActivity changes activity order", () => {
    const updatedActivity = createActivity({
      id: 101,
      parentId: 10,
      order: 0,
    });

    const state = workflowSlice.reducer(
      createWorkflowState(),
      WorkflowActions.saveActivity.fulfilled(updatedActivity, "request-id", {
        id: 101,
        parentId: 10,
        order: 0,
      }),
    );

    expect(state.scrollToActivityId).toBe(101);
    expect(state.nodes.meta[10].childrenIds).toEqual([101, 100]);
  });

  it("does not set scrollToActivityId when saveActivity updates without moving", () => {
    const unchangedActivity = createActivity({
      id: 101,
      parentId: 10,
      order: 1,
    });

    const state = workflowSlice.reducer(
      createWorkflowState({ scrollToActivityId: null }),
      WorkflowActions.saveActivity.fulfilled(unchangedActivity, "request-id", {
        id: 101,
        parentId: 10,
        order: 1,
      }),
    );

    expect(state.scrollToActivityId).toBeNull();
  });

  it("expands ancestor topics when saveActivity moves an activity into a nested folder", () => {
    const nodes: NodesMap = {
      topics: {
        10: createTopic({ id: 10, order: 0 }),
        20: createTopic({
          id: 20,
          parentId: 10,
          name: "Subfolder",
          order: 0,
        }),
      },
      activities: {
        100: createActivity({ id: 100, parentId: 10, order: 0 }),
        101: createActivity({ id: 101, parentId: 10, order: 1 }),
      },
      meta: {
        [rootTopicId]: createEmptyMeta([10]),
        10: createEmptyMeta([100, 101, 20]),
        20: createEmptyMeta([]),
        100: createEmptyMeta(),
        101: createEmptyMeta(),
      },
    };
    const updatedActivity = createActivity({
      id: 101,
      parentId: 20,
      order: 0,
    });

    const state = workflowSlice.reducer(
      createWorkflowState({ nodes }),
      WorkflowActions.saveActivity.fulfilled(updatedActivity, "request-id", {
        id: 101,
        parentId: 20,
        order: 0,
      }),
    );

    expect(state.topicsExpandCollapse).toEqual({
      20: true,
      10: true,
    });
  });

  it("updates the activity without scrolling when the previous activity is missing", () => {
    const updatedActivity = createActivity({
      id: 999,
      parentId: 20,
      order: 0,
    });

    const state = workflowSlice.reducer(
      createWorkflowState(),
      WorkflowActions.saveActivity.fulfilled(updatedActivity, "request-id", {
        id: 999,
        parentId: 20,
        order: 0,
      }),
    );

    expect(state.nodes.activities[999]).toEqual(updatedActivity);
    expect(state.scrollToActivityId).toBeNull();
    expect(state.toasts).toHaveLength(0);
  });
});
