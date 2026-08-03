import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  type CourseSettings,
  courseSettingsQuery,
} from "../api/nb/service/courseSettingsQuery.ts";
import {
  type UserPermissions,
  userPermissionsQuery,
} from "../api/nb/service/userPermissionsQuery.ts";
import {
  type GradebookSettings,
  gradebookSettingsQuery,
} from "../api/progressapp/gradebookSettingsQuery.ts";
import { activitySettingsQuery } from "../api/services/courseservices/activitySettingsQuery.ts";
import { LOW_SEVERITY_ERROR } from "../constants/commonConstants.ts";
import type { AppState } from "../types/reduxTypes.ts";
import { invariant } from "../utilities/utilities.ts";
import { ErrorActions } from "./error.ts";
import { SnapshotSelectors } from "./snapshot/snapshot.ts";

interface CourseSettingsState {
  activity?: unknown;
  dashboard: CourseSettings;
  gradebook: GradebookSettings;
  userPermissions: UserPermissions[];
}

const initialState: CourseSettingsState = {
  dashboard: {
    dashboard: {
      enabled: false,
    },
    timePickerDefaults: {
      dueTimeDefault: "",
      availableTimeDefault: "",
    },
  },
  gradebook: {
    zeroGradeRule: "ACTIVITIES_ONLY",
    isLmsGradeSyncEnabled: false,
    isLmsSyncAutoZero: false,
    lmsDateSyncSettings: {
      isLmsDateSyncEnabled: false,
      activityIds: [],
    },
  },
  userPermissions: [],
};

const requestActivitySettings = createAsyncThunk<
  unknown,
  void,
  { state: AppState }
>("courseSettings/activitySettingsRequest", async (_, thunkAPI) => {
  const { snapshot } = SnapshotSelectors.getSnapshotData(thunkAPI.getState());

  try {
    invariant(
      snapshot.cgi,
      "Action requestActivitySettings called in course with no CGI",
    );
    return await activitySettingsQuery(snapshot.cgi);
  } catch {
    thunkAPI.dispatch(
      ErrorActions.logNewError({
        message: `Oops! We encountered an error while retriving Activity Settings`,
        severity: LOW_SEVERITY_ERROR,
      }),
    );
  }
});

const requestDashboardSettings = createAsyncThunk<
  CourseSettings,
  void,
  { state: AppState }
>("courseSettings/dashboardRequest", async (_, thunkAPI) => {
  const { snapshot } = SnapshotSelectors.getSnapshotData(thunkAPI.getState());

  try {
    const settings = await courseSettingsQuery(snapshot.snapshotId);

    settings.weekview ??= {
      enabled: true,
    };

    const { userInfoSettings, defaultViewSelection } = settings;

    // other views like unitview should fall back to listview
    settings.defaultViewSelection =
      defaultViewSelection === "weekview" ? defaultViewSelection : "listview";

    if (userInfoSettings?.studentIdsRequired) {
      // TODO [Student] if user role is student, and studentIdsRequired,
      //  and userProfile.studentId is undefined, then we show the modal.
      // Instead of setting a flag in Toolbar reducer, just open modal directly.
      // See:
      // client/src/components/ToolbarManager/ToolbarManager.js#309
      // client/src/components/ToolbarManager/ToolbarReducers.js#243
      // thunkAPI.dispatch(ModalsActions.openModal("showStudentIDRequestModal"));
    }

    return settings;
  } catch (error) {
    thunkAPI.dispatch(
      ErrorActions.logNewError({
        message:
          "Oops! We encountered an error while retrieving Dashboard Settings",
        severity: LOW_SEVERITY_ERROR,
      }),
    );
    throw error;
  }
});

const requestGradebookSettings = createAsyncThunk<
  GradebookSettings,
  void,
  { state: AppState }
>("courseSettings/gradebookRequest", async (_, thunkAPI) => {
  const { snapshot } = SnapshotSelectors.getSnapshotData(thunkAPI.getState());

  try {
    return await gradebookSettingsQuery(snapshot.snapshotId);
  } catch (error) {
    thunkAPI.dispatch(
      ErrorActions.logNewError({
        message: `Oops! We encountered an error while retriving Gradebook Settings`,
        severity: LOW_SEVERITY_ERROR,
      }),
    );
    throw error;
  }
});

const requestUserPermissions = createAsyncThunk<
  UserPermissions[],
  void,
  { state: AppState }
>("courseSettings/userPermissionsRequest", async (_, thunkAPI) => {
  const { snapshot } = SnapshotSelectors.getSnapshotData(thunkAPI.getState());

  try {
    invariant(
      !snapshot.isMaster,
      "Action requestUserPermissions called in master",
    );
    return await userPermissionsQuery(snapshot.orgId, snapshot.snapshotId);
  } catch (error) {
    thunkAPI.dispatch(
      ErrorActions.logNewError({
        message: `Oops! We encountered an error while retriving User Permissions Settings`,
        severity: LOW_SEVERITY_ERROR,
      }),
    );
    throw error;
  }
});

const courseSettingsSlice = createSlice({
  name: "courseSettings",
  initialState,
  reducers: {},
  extraReducers: (builder) =>
    builder
      .addAsyncThunk(requestActivitySettings, {
        fulfilled: (state, action) => {
          state.activity = action.payload;
        },
      })
      .addAsyncThunk(requestDashboardSettings, {
        fulfilled: (state, action) => {
          state.dashboard = action.payload;
        },
      })
      .addAsyncThunk(requestGradebookSettings, {
        fulfilled: (state, action) => {
          state.gradebook = action.payload;
        },
      })
      .addAsyncThunk(requestUserPermissions, {
        fulfilled: (state, action) => {
          state.userPermissions = action.payload;
        },
      }),
  selectors: {
    getActivitySettings: (state) => state.activity,
    getDashboardSettings: (state) => state.dashboard,
    getGradebookSettings: (state) => state.gradebook,
    getUserPermissions: (state) => state.userPermissions,
  },
});

export const CourseSettingsActions = {
  requestActivitySettings,
  requestDashboardSettings,
  requestGradebookSettings,
  requestUserPermissions,
};
export const CourseSettingsSelectors = courseSettingsSlice.selectors;

export default courseSettingsSlice;
