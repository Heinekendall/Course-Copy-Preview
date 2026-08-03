import { fireEvent, render, screen } from "@testing-library/react";
import { DateTime } from "luxon";

import {
  EREADER_APP_NAMES,
  FLASHCARD_APP_NAMES,
  MEDIA_APP_NAME,
} from "../../constants/activityConstants.ts";
import { ROLES, type Roles } from "../../constants/roleConstants.ts";
import defaultPreloadedState from "../../store/__fixtures__/stateSnapshot.json";
import type { AppState } from "../../types/reduxTypes.ts";
import { getHelpers, updateObjectByPaths } from "../../utilities/testUtils.tsx";
import AddActivityButtonGroup from "./AddActivityButtonGroup/AddActivityButtonGroup.tsx";
import LearningPath from "./LearningPath";
import { LPNChildRoutes } from "./LearningPath.router.tsx";

describe("LearningPath", () => {
  function setLearningPathSearch(
    search = "?snapshotId=217422&eISBN=9798214120959",
  ) {
    window.history.pushState({}, "", `/${search}`);
  }

  function renderLPN(search?: string) {
    setLearningPathSearch(search);

    const { store, wrapper } = getHelpers({
      routeChildren: LPNChildRoutes,
    });

    return {
      store,
      ...render(<LearningPath />, { wrapper }),
    };
  }

  function getActivityEndDate(state: AppState, activityId: number) {
    const endDate = state.workflow.nodes.activities[activityId]?.endDate;

    if (typeof endDate !== "number") {
      throw new Error(`Missing end date for activity ${activityId}`);
    }

    return endDate;
  }

  function formatActivityEndDate(state: AppState, activityId: number) {
    return DateTime.fromMillis(getActivityEndDate(state, activityId), {
      zone: "UTC",
    })
      .setZone("America/Denver")
      .toFormat("MMM d yyyy '@' h:mm a ZZZZ");
  }

  it("renders", () => {
    renderLPN();
  });

  it("opens the course preview mode from the entry setup query", () => {
    renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver",
    );

    expect(
      screen.getByRole("region", { name: "Course Preview" }),
    ).toBeVisible();
    expect(screen.getByText("Preview")).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Preview" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "List View" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "Week View" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    expect(screen.getByRole("list", { name: "Course content" })).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "WEEK 1 August 3-9 0 activities" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText("Chapter 01 Read It: Introduction to Phlebotomy"),
    ).toBeVisible();
    expect(
      screen.getByText("Chapter 01 Concept Check 1: Areas of a Hospital"),
    ).toBeVisible();
    expect(
      screen.getByRole("button", {
        name: "Due Sep 13 2026 @ 7:33 PM MDT",
      }),
    ).toBeVisible();
    expect(
      screen.queryByText("Read Chapter 1 Course Basics"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /More options/ }),
    ).not.toBeInTheDocument();

    const learnItFolder = screen.getAllByRole("button", {
      name: /^Learn It/,
    })[0];

    expect(learnItFolder).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(learnItFolder);

    expect(learnItFolder).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByText("Chapter 01 Concept Check 1: Areas of a Hospital"),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText("Chapter 01 Read It: Introduction to Phlebotomy"),
    ).toBeVisible();

    fireEvent.click(learnItFolder);

    expect(learnItFolder).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText("Chapter 01 Concept Check 1: Areas of a Hospital"),
    ).toBeVisible();

    const chapterFolder = screen.getByRole("button", {
      name: /Chapter 01: Introduction to Phlebotomy/,
    });

    fireEvent.click(chapterFolder);

    expect(chapterFolder).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.queryByText("Chapter 01 Read It: Introduction to Phlebotomy"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("Chapter 01 Concept Check 1: Areas of a Hospital"),
    ).not.toBeInTheDocument();

    fireEvent.click(chapterFolder);

    expect(chapterFolder).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText("Chapter 01 Read It: Introduction to Phlebotomy"),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("tab", { name: "Week View" }));

    expect(screen.getByRole("tab", { name: "Week View" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      screen.getByRole("button", { name: "WEEK 1 August 3-9 0 activities" }),
    ).toBeVisible();
    expect(
      screen.getByRole("button", { name: "WEEK 2 August 10-16 0 activities" }),
    ).toBeVisible();
    expect(
      screen.getByRole("button", { name: "WEEK 3 August 17-23 0 activities" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("group", { name: "WEEK 1 week view" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryAllByRole("group", { name: /WEEK \d+ week view/ }),
    ).not.toHaveLength(0);
    expect(screen.queryByText("No activities")).not.toBeInTheDocument();
    expect(
      screen.getByText("Chapter 01 Concept Check 1: Areas of a Hospital"),
    ).toBeVisible();
    expect(
      screen.queryByText("Chapter 01 Read It: Introduction to Phlebotomy"),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /More options/ }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "List View" }));

    expect(screen.getByRole("tab", { name: "List View" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("list", { name: "Course content" })).toBeVisible();
    expect(
      screen.queryByRole("group", { name: "WEEK 1 week view" }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Apply" }));

    expect(
      screen.queryByRole("region", { name: "Course Preview" }),
    ).not.toBeInTheDocument();
    expect(document.location.search).toBe(
      "?snapshotId=217422&eISBN=9798214120959",
    );
  });

  it("opens course preview mode in week view from the preview view query", () => {
    const { store } = renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver&courseEntryPreviewView=week",
    );
    const originalDueDate = getActivityEndDate(store.getState(), 60000001);

    expect(screen.getByRole("tab", { name: "Week View" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "List View" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
    expect(
      screen.getByRole("button", { name: "WEEK 1 August 3-9 0 activities" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("list", { name: "Course content" }),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Labor Day")).toBeVisible();
    expect(
      screen.getByText("Indigenous Peoples' Day / Columbus Day"),
    ).toBeVisible();
    expect(screen.getByText("Veterans Day")).toBeVisible();
    expect(screen.getByText("Thanksgiving Day")).toBeVisible();
    expect(screen.getByRole("button", { name: "Sep 7 2026" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Oct 12 2026" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Nov 11 2026" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Nov 26 2026" })).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Apply" }));

    expect(formatActivityEndDate(store.getState(), 60000001)).toBe(
      "Sep 13 2026 @ 7:33 PM MDT",
    );
    expect(getActivityEndDate(store.getState(), 60000001)).not.toBe(
      originalDueDate,
    );
    expect(store.getState().workflow.currentPane).toBe("rollingWeek");
    expect(store.getState().workflow.weeks[0].dateRange).toBe("Aug 3 - Aug 9");
    expect(
      store.getState().workflow.weeks.at(-1)?.startDate,
    ).toBeLessThanOrEqual(
      DateTime.fromISO("2026-12-18T23:59:59", {
        zone: "America/Denver",
      }).toMillis(),
    );
    expect(store.getState().workflow.weeks.at(-1)?.endDate).toBeGreaterThan(
      DateTime.fromISO("2026-12-18T23:59:59", {
        zone: "America/Denver",
      }).toMillis(),
    );
    expect(document.location.search).toBe(
      "?snapshotId=217422&eISBN=9798214120959",
    );
    expect(screen.getByText("Week 1")).toBeVisible();
    expect(
      store.getState().workflow.weeks.some((week) => {
        const activityEndDate = getActivityEndDate(store.getState(), 60000001);

        return (
          week.isExpanded &&
          activityEndDate >= week.startDate &&
          activityEndDate < week.endDate
        );
      }),
    ).toBeTrue();
    expect(
      screen.getByText("Chapter 01 Concept Check 1: Areas of a Hospital"),
    ).toBeVisible();
  });

  it("updates a skipped holiday date and pushes due activities off the holiday", () => {
    const { store } = renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver&courseEntryPreviewView=week",
    );

    fireEvent.click(screen.getByRole("button", { name: "Sep 7 2026" }));

    expect(
      screen.getByRole("dialog", { name: /Update holiday date for Labor Day/ }),
    ).toBeVisible();
    expect(screen.queryByLabelText("Time")).not.toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Select September 13, 2026" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Done" }));

    expect(screen.getByRole("button", { name: "Sep 13 2026" })).toBeVisible();
    expect(
      screen.queryByRole("button", {
        name: "Due Sep 13 2026 @ 7:33 PM MDT",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Due Sep 14 2026 @ 7:33 PM MDT",
      }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Apply" }));

    expect(formatActivityEndDate(store.getState(), 60000001)).toBe(
      "Sep 14 2026 @ 7:33 PM MDT",
    );
  });

  it("adds a break no class date and pushes due activities off the new skipped day", () => {
    const { store } = renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver&courseEntryPreviewView=week",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Add Break / No Class" }),
    );

    expect(
      screen.getByRole("dialog", {
        name: "Add break/no class date for Break / No Class",
      }),
    ).toBeVisible();
    expect(screen.getByLabelText("Break Name")).toHaveValue("Break / No Class");
    fireEvent.input(screen.getByLabelText("Break Name"), {
      target: { value: "Faculty Planning Day" },
    });
    expect(screen.getByLabelText("Start Date")).toHaveValue("08/03/2026");
    expect(screen.getByLabelText("End Date")).toHaveValue("");

    fireEvent.click(
      screen.getByRole("button", { name: "Open start date picker" }),
    );

    expect(
      screen.getByRole("group", { name: "Start Date calendar" }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Select September 13, 2026" }),
    );

    expect(screen.getByLabelText("Start Date")).toHaveValue("09/13/2026");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getByText("Faculty Planning Day")).toBeVisible();
    expect(screen.getByRole("button", { name: "Sep 13 2026" })).toBeVisible();
    expect(
      screen.queryByRole("button", {
        name: "Due Sep 13 2026 @ 7:33 PM MDT",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Due Sep 14 2026 @ 7:33 PM MDT",
      }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Apply" }));

    expect(formatActivityEndDate(store.getState(), 60000001)).toBe(
      "Sep 14 2026 @ 7:33 PM MDT",
    );
  });

  it("adds a break no class date range and pushes due activities after the range", () => {
    const { store } = renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver&courseEntryPreviewView=week",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Add Break / No Class" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Open start date picker" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Select September 13, 2026" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Open end date picker" }),
    );

    expect(
      screen.getByRole("group", { name: "End Date calendar" }),
    ).toBeVisible();

    fireEvent.click(
      screen.getByRole("button", { name: "Select September 14, 2026" }),
    );

    expect(screen.getByLabelText("End Date")).toHaveValue("09/14/2026");
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getAllByText("Break / No Class")).toHaveLength(2);
    expect(screen.getByRole("button", { name: "Sep 13 2026" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Sep 14 2026" })).toBeVisible();
    expect(
      screen.queryByRole("button", {
        name: "Due Sep 13 2026 @ 7:33 PM MDT",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", {
        name: "Due Sep 14 2026 @ 7:33 PM MDT",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Due Sep 15 2026 @ 7:33 PM MDT",
      }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Apply" }));

    expect(formatActivityEndDate(store.getState(), 60000001)).toBe(
      "Sep 15 2026 @ 7:33 PM MDT",
    );
  });

  it("clears the optional break end date before saving", () => {
    renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver&courseEntryPreviewView=week",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Add Break / No Class" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Open start date picker" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Select September 13, 2026" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Open end date picker" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Select September 14, 2026" }),
    );

    expect(screen.getByLabelText("End Date")).toHaveValue("09/14/2026");

    fireEvent.click(screen.getByRole("button", { name: "Clear end date" }));

    expect(screen.getByLabelText("End Date")).toHaveValue("");

    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getAllByText("Break / No Class")).toHaveLength(1);
    expect(screen.getByRole("button", { name: "Sep 13 2026" })).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Sep 14 2026" }),
    ).not.toBeInTheDocument();
  });

  it("deletes a break no class date and restores affected due activities", () => {
    renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver&courseEntryPreviewView=week",
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Add Break / No Class" }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "Open start date picker" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    fireEvent.click(
      screen.getByRole("button", { name: "Select September 13, 2026" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    expect(screen.getByText("Break / No Class")).toBeVisible();
    expect(
      screen.getByRole("button", {
        name: "Due Sep 14 2026 @ 7:33 PM MDT",
      }),
    ).toBeVisible();

    fireEvent.click(
      screen.getByRole("button", { name: "Delete Break / No Class" }),
    );

    expect(screen.queryByText("Break / No Class")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Due Sep 13 2026 @ 7:33 PM MDT",
      }),
    ).toBeVisible();
  });

  it("updates a due date in course preview mode", () => {
    const { store } = renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver",
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: "Due Sep 13 2026 @ 7:33 PM MDT",
      }),
    );

    expect(
      screen.getByRole("dialog", { name: /Update due date/ }),
    ).toBeVisible();
    expect(screen.getByText("September")).toBeVisible();
    expect(screen.getByText("2026")).toBeVisible();
    expect(screen.getByRole("button", { name: "Today" })).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Previous month" }),
    ).toBeVisible();
    expect(screen.getByRole("button", { name: "Next month" })).toBeVisible();

    fireEvent.click(
      screen.getByRole("button", { name: "Select September 14, 2026" }),
    );
    fireEvent.change(screen.getByLabelText("Time"), {
      target: { value: "10:30 PM" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Done" }));

    expect(
      screen.getByRole("button", {
        name: "Due Sep 14 2026 @ 10:30 PM MDT",
      }),
    ).toBeVisible();
    expect(
      screen.queryByRole("dialog", { name: /Update due date/ }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Apply" }));

    expect(formatActivityEndDate(store.getState(), 60000001)).toBe(
      "Sep 14 2026 @ 10:30 PM MDT",
    );
  });

  it("adds a due date from a no due date preview activity", () => {
    const { store } = renderLPN(
      "?snapshotId=217422&eISBN=9798214120959&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver",
    );

    fireEvent.click(screen.getAllByRole("button", { name: "Add Due Date" })[0]);

    expect(
      screen.getByRole("dialog", { name: /Update due date/ }),
    ).toBeVisible();
    expect(screen.getByText("September")).toBeVisible();
    expect(screen.getByText("2026")).toBeVisible();
    expect(screen.getByLabelText("Time")).toHaveValue("11:59 PM");

    fireEvent.click(
      screen.getByRole("button", { name: "Select September 14, 2026" }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Done" }));

    expect(
      screen.getByRole("button", {
        name: "Due Sep 14 2026 @ 11:59 PM MDT",
      }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("tab", { name: "Week View" }));

    expect(
      screen.getByText("Chapter 01 Read It: Introduction to Phlebotomy"),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Apply" }));

    expect(formatActivityEndDate(store.getState(), 60000000)).toBe(
      "Sep 14 2026 @ 11:59 PM MDT",
    );
  });

  describe("AddActivityButtonGroup", () => {
    const defaultState = defaultPreloadedState as unknown as AppState;
    const baseAddActivity =
      defaultState.activityTypes.distinctActivitiesData.add[0];

    function getAddActivity(appName: string, title: string) {
      return {
        ...baseAddActivity,
        title,
        metadata: {
          ...baseAddActivity.metadata,
          appName,
          appDisplayName: title,
          displayName: title,
          name: title,
        },
      };
    }

    function getMindapps(disabledAppName: string, isDisabled: boolean) {
      return defaultState.snapshot.snapshotData.mindapps.map((mindapp) =>
        mindapp.name === disabledAppName
          ? {
              ...mindapp,
              features: {
                ...mindapp.features,
                masterActivitiesManagementDisabled: isDisabled,
              },
            }
          : mindapp,
      );
    }

    function renderAddActivityButtonGroup(
      stateUpdates: Record<string, unknown> = {},
      { openAddMenu = true }: { openAddMenu?: boolean } = {},
    ) {
      const { wrapper } = getHelpers({
        preloadedState: updateObjectByPaths(defaultState, stateUpdates),
      });

      render(<AddActivityButtonGroup />, { wrapper });

      if (openAddMenu) {
        fireEvent.click(
          screen.getByRole("button", { name: "Add to Learning Path" }),
        );
      }
    }

    it("does not render the AI Assistant action panel trigger", () => {
      renderAddActivityButtonGroup({}, { openAddMenu: false });

      expect(
        screen.queryByRole("button", { name: "AI Assistant" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByRole("dialog", { name: "AI Assistant" }),
      ).not.toBeInTheDocument();
      expect(document.body).not.toHaveClass("ai-assistant-docked");
    });

    it("filters disabled add activities for master snapshots", () => {
      renderAddActivityButtonGroup({
        "snapshot.snapshotData.snapshot.isMaster": true,
        "snapshot.snapshotData.mindapps": getMindapps(
          FLASHCARD_APP_NAMES[0],
          true,
        ),
      });

      expect(
        screen.queryByRole("menuitem", { name: "Flashcards" }),
      ).not.toBeInTheDocument();
      expect(screen.getByRole("menuitem", { name: "Bongo" })).toBeVisible();
    });

    it("does not filter disabled add activities for non-master snapshots", () => {
      renderAddActivityButtonGroup({
        "snapshot.snapshotData.snapshot.isMaster": false,
        "snapshot.snapshotData.mindapps": getMindapps(
          FLASHCARD_APP_NAMES[0],
          true,
        ),
      });

      expect(
        screen.getByRole("menuitem", { name: "Flashcards" }),
      ).toBeVisible();
    });

    it.each([ROLES.SUPER_ADMIN, ROLES.COURSECARE])(
      "shows eReader add activity for %s users in non-master snapshots",
      (role: Roles) => {
        renderAddActivityButtonGroup({
          "activityTypes.distinctActivitiesData.add": [
            ...defaultState.activityTypes.distinctActivitiesData.add,
            getAddActivity(EREADER_APP_NAMES[0], "Add Reading Item"),
          ],
          "snapshot.snapshotData.snapshot.isMaster": false,
          "userProfile.userProfileData.role": role,
        });

        expect(
          screen.getByRole("menuitem", { name: "Add Reading Item" }),
        ).toBeVisible();
      },
    );

    it("hides eReader add activity for instructor users", () => {
      renderAddActivityButtonGroup({
        "activityTypes.distinctActivitiesData.add": [
          ...defaultState.activityTypes.distinctActivitiesData.add,
          getAddActivity(EREADER_APP_NAMES[0], "Add Reading Item"),
        ],
        "snapshot.snapshotData.snapshot.isMaster": false,
        "userProfile.userProfileData.role": ROLES.INSTRUCTOR,
      });

      expect(
        screen.queryByRole("menuitem", { name: "Add Reading Item" }),
      ).not.toBeInTheDocument();
    });

    it("shows media add activity for production users", () => {
      renderAddActivityButtonGroup({
        "activityTypes.distinctActivitiesData.add": [
          ...defaultState.activityTypes.distinctActivitiesData.add,
          getAddActivity(MEDIA_APP_NAME, "Media Activity"),
        ],
        "userProfile.userProfileData.role": ROLES.PRODUCTION,
      });

      expect(
        screen.getByRole("menuitem", { name: "Media Activity" }),
      ).toBeVisible();
    });
  });
});
