import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { NODE_TYPES } from "../../constants/activityConstants.ts";
import type {
  CourseWeek,
  NodesMap,
  PlatformFilter,
  ToastMessage,
} from "../../types/types.ts";
import { buildWeeks } from "../../utilities/courseUtils.ts";
import { invariant } from "../../utilities/utilities.ts";
import { SnapshotActions } from "../snapshot/snapshot.ts";
import { generateActivityTakeId } from "./actions/generateActivityTakeId.ts";
import { requestActivityData } from "./actions/requestActivityData.ts";
import {
  fetchCncData,
  fetchNodes,
  requestNodes,
} from "./actions/requestNodes.ts";
import { requestTopicAndTypeFromGopher } from "./actions/requestTopicAndTypeFromGopher.ts";
import { requestWeightedActivities } from "./actions/requestWeightedActivities.ts";
import { saveActivity } from "./actions/saveActivity.ts";
import * as OutlineViewCheckboxes from "./utils/checkboxesUtils.ts";
import {
  preserveVisibilityForActivityFilter,
  updateActivityVisibilityOnFilter,
} from "./utils/filterUtils.ts";
import {
  applyActivityMoveToNodes,
  expandAncestorTopics,
} from "./utils/updateNodeOrder.ts";

interface WorkflowState {
  currentActivityFilters: PlatformFilter[];
  currentPane: "outline" | "rollingWeek";
  filterSet: string[];
  isAnyActivityChecked: boolean;
  isExpandAll: boolean;
  isFetchingNodes: boolean;
  isWorkFlowInitialized: boolean;
  nodes: NodesMap;
  rootTopicId: number | null;
  showHiddenItems: boolean;
  showLoading: boolean;
  toasts: ToastMessage[];
  topicsExpandCollapse: Record<string, boolean>;
  weeks: CourseWeek[];
  weightedActivitiesIds: number[];
  scrollToActivityId: number | null;
}

type ActivityDueDateUpdate = { endDate: number; id: number };

const initialState: WorkflowState = {
  currentActivityFilters: [],
  currentPane: "outline",
  filterSet: [],
  isAnyActivityChecked: false,
  isFetchingNodes: false,
  isExpandAll: false,
  isWorkFlowInitialized: false,
  nodes: {
    activities: {},
    topics: {},
    meta: {},
  },
  rootTopicId: null,
  showHiddenItems: false,
  showLoading: false,
  toasts: [],
  topicsExpandCollapse: {},
  weeks: [],
  weightedActivitiesIds: [],
  scrollToActivityId: null,
};

const workflowSlice = createSlice({
  name: "workflow",
  initialState,
  reducers: {
    addToast: {
      prepare(toast: Omit<ToastMessage, "id">) {
        const id = crypto.randomUUID();
        return { payload: { ...toast, id } };
      },
      reducer(state, action: PayloadAction<ToastMessage>) {
        state.toasts.push(action.payload);
      },
    },
    dismissToast: (state, action: PayloadAction<string>) => {
      const index = state.toasts.findIndex(
        (toast) => toast.id === action.payload,
      );

      if (index !== -1) {
        state.toasts.splice(index, 1);
      }
    },
    expandAllTopics: (state) => {
      state.isExpandAll = true;
      state.topicsExpandCollapse = {};
    },
    collapseAllTopics: (state) => {
      state.isExpandAll = false;
      state.topicsExpandCollapse = {};
    },
    expandAllWeeks: (state) => {
      for (const week of state.weeks) {
        week.isExpanded = true;
      }
    },
    collapseAllWeeks: (state) => {
      for (const week of state.weeks) {
        week.isExpanded = false;
      }
    },
    clearScrollToActivity: (state) => {
      state.scrollToActivityId = null;
    },
    clearOutlineViewSelection: (state) => {
      for (const meta of Object.values(state.nodes.meta)) {
        meta.isChecked = false;
        meta.isIndeterminate = false;
      }

      state.isAnyActivityChecked = false;
    },
    setCurrentActivityFilters: (
      state,
      action: PayloadAction<PlatformFilter[]>,
    ) => {
      state.currentActivityFilters = action.payload;
      updateActivityVisibilityOnFilter(
        state.nodes,
        action.payload,
        state.weightedActivitiesIds,
      );
    },
    setCurrentPane: (
      state,
      action: PayloadAction<"rollingWeek" | "outline">,
    ) => {
      state.currentPane = action.payload;
    },
    toggleExpandTopic: (
      state,
      action: PayloadAction<{ id: number; isExpanded: boolean }>,
    ) => {
      const { id, isExpanded } = action.payload;
      state.topicsExpandCollapse[id] = isExpanded;
    },
    toggleExpandWeek: (state, action: PayloadAction<number>) => {
      const week = state.weeks[action.payload - 1];
      if (!week) return;
      week.isExpanded = !week.isExpanded;
    },
    toggleHiddenItems: (state) => {
      state.showHiddenItems = !state.showHiddenItems;
    },
    toggleLoading: (state, action: PayloadAction<boolean>) => {
      state.showLoading = action.payload;
    },
    applyActivityDueDates: (
      state,
      action: PayloadAction<ActivityDueDateUpdate[]>,
    ) => {
      for (const { endDate, id } of action.payload) {
        const activity = state.nodes.activities[id];

        if (activity) {
          activity.endDate = endDate;
        }
      }
    },
    applyCourseEntryPreviewDates: (
      state,
      action: PayloadAction<{
        activityDueDates: ActivityDueDateUpdate[];
        courseEndDate: number;
        courseStartDate: number;
      }>,
    ) => {
      const { activityDueDates, courseEndDate, courseStartDate } =
        action.payload;
      const appliedDueDates: number[] = [];

      for (const { endDate, id } of activityDueDates) {
        const activity = state.nodes.activities[id];

        if (activity) {
          activity.endDate = endDate;
          appliedDueDates.push(endDate);
        }
      }

      state.weeks =
        courseEndDate > courseStartDate
          ? buildWeeks(courseStartDate, courseEndDate)
          : [];
      for (const week of state.weeks) {
        week.isExpanded = appliedDueDates.some(
          (dueDate) => dueDate >= week.startDate && dueDate < week.endDate,
        );
      }
      state.currentPane = "rollingWeek";
    },
    toggleOutlineViewCheckbox: (state, action: PayloadAction<number>) => {
      if (!state.rootTopicId) return;

      OutlineViewCheckboxes.toggle(
        state.rootTopicId,
        state.nodes,
        action.payload,
        state.showHiddenItems,
        state.currentActivityFilters,
      );

      state.isAnyActivityChecked = Object.values(state.nodes.activities).some(
        (activity) => state.nodes.meta[activity.id].isChecked,
      );
    },
  },
  extraReducers: (builder) =>
    builder
      .addAsyncThunk(fetchNodes, {
        pending: (state) => {
          state.isFetchingNodes = true;
        },
        fulfilled: (state, action) => {
          const nodes = action.payload;
          const rootTopicId = Object.values(nodes.topics).find(
            (node) => node.type === NODE_TYPES.PATH,
          )?.id;
          invariant(rootTopicId, "Cannot find PATH node in snapshot");

          preserveVisibilityForActivityFilter(state.nodes, nodes);
          state.rootTopicId = rootTopicId;
        },
        settled: (state) => {
          state.isFetchingNodes = false;
        },
      })
      .addAsyncThunk(requestActivityData, {
        fulfilled: (state, action) => {
          for (const metadata of action.payload) {
            state.nodes.meta[metadata.id] = state.nodes.meta[metadata.id] || {};
            state.nodes.meta[metadata.id].metadata = metadata;
          }
        },
      })
      .addAsyncThunk(fetchCncData, {
        fulfilled: () => {
          // FIXME [Master] it should be metadata (like requestActivityData) but double check
        },
      })
      .addAsyncThunk(requestTopicAndTypeFromGopher, {
        fulfilled: (state, action) => {
          const { lpnQuestionTypes, indexedPayload } = action.payload;

          state.filterSet = lpnQuestionTypes;

          for (const activity of Object.values(state.nodes.activities)) {
            if (!activity.refId) continue;

            const gopherAttributes = indexedPayload[activity.refId];

            if (gopherAttributes) {
              state.nodes.meta[activity.id].attributes = {
                terms: gopherAttributes.terms,
                questionTypes: gopherAttributes.questionTypes,
              };
            }
          }
        },
      })
      .addAsyncThunk(requestWeightedActivities, {
        fulfilled: (state, action) => {
          state.weightedActivitiesIds = action.payload;
        },
      })
      .addAsyncThunk(saveActivity, {
        fulfilled: (state, action) => {
          const updated = action.payload;
          const previous = state.nodes.activities[updated.id];

          if (!previous || state.rootTopicId == null) {
            state.nodes.activities[updated.id] = updated;
            return;
          }

          applyActivityMoveToNodes(state.nodes, updated, previous.parentId);
          expandAncestorTopics(
            state.topicsExpandCollapse,
            state.nodes,
            state.rootTopicId,
            updated.parentId,
          );

          const didMove =
            previous.parentId !== updated.parentId ||
            previous.order !== updated.order;

          if (didMove) {
            state.scrollToActivityId = updated.id;
          }
        },
      })
      .addAsyncThunk(SnapshotActions.requestSnapshotData, {
        fulfilled: (state, action) => {
          const { snapshot, course } = action.payload;

          state.weeks =
            !snapshot.isMaster && course
              ? buildWeeks(course.startDate, course.endDate)
              : [];
        },
      }),

  selectors: {
    getCurrentActivityFilters: (state) => state.currentActivityFilters,
    getCurrentPane: (state) => state.currentPane,
    getCheckedActivityCount: (state) =>
      Object.values(state.nodes.activities).reduce((count, activity) => {
        return count + (state.nodes.meta[activity.id]?.isChecked ? 1 : 0);
      }, 0),
    getFilterSet: (state) => state.filterSet,
    getIsAnyActivityChecked: (state) => state.isAnyActivityChecked,
    getIsExpandAll: (state) => state.isExpandAll,
    getNodes: (state) => state.nodes,
    getRootTopicId: (state) => state.rootTopicId,
    getShowHiddenItems: (state) => state.showHiddenItems,
    getShowLoading: (state) => state.showLoading,
    getToasts: (state) => state.toasts,
    getTopicsExpandCollapse: (state) => state.topicsExpandCollapse,
    getWeeks: (state) => state.weeks,
    getWeightedActivitiesIds: (state) => state.weightedActivitiesIds,
    getScrollToActivityId: (state) => state.scrollToActivityId,
  },
});

export const WorkflowActions = {
  ...workflowSlice.actions,
  generateActivityTakeId,
  requestActivityData,
  requestNodes,
  requestTopicAndTypeFromGopher,
  requestWeightedActivities,
  saveActivity,
};
export const WorkflowSelectors = workflowSlice.selectors;

export default workflowSlice;
