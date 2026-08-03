import { fireEvent, render, screen, within } from "@testing-library/react";

import ModalsContainer from "../../../components/ModalsContainer/ModalsContainer.tsx";
import defaultPreloadedState from "../../../store/__fixtures__/stateSnapshot.json";
import { WorkflowSelectors } from "../../../store/workflow/workflow.ts";
import type { AppState } from "../../../types/reduxTypes.ts";
import {
  getHelpers,
  updateObjectByPaths,
} from "../../../utilities/testUtils.tsx";
import BulkEditActionBar from "./BulkEditActionBar.tsx";

const activityIds = Object.keys(
  (defaultPreloadedState as AppState).workflow.nodes.activities,
).slice(0, 2);

function getPreloadedState(selectedCount = 0) {
  const updates: Record<string, unknown> = {
    "workflow.isAnyActivityChecked": selectedCount > 0,
  };

  activityIds.forEach((id, index) => {
    updates[`workflow.nodes.meta.${id}.isChecked`] = index < selectedCount;
    updates[`workflow.nodes.meta.${id}.isIndeterminate`] = false;
  });

  return updateObjectByPaths(defaultPreloadedState as AppState, updates);
}

function renderBulkEditActionBar(selectedCount = 0) {
  const { store, wrapper } = getHelpers({
    preloadedState: getPreloadedState(selectedCount),
  });

  render(<BulkEditActionBar />, { wrapper });

  return store;
}

function renderBulkEditActionBarWithModals(selectedCount = 0) {
  const { store, wrapper } = getHelpers({
    preloadedState: getPreloadedState(selectedCount),
  });

  render(
    <>
      <BulkEditActionBar />
      <ModalsContainer />
    </>,
    { wrapper },
  );

  return store;
}

function updateTimePicker(
  label: string,
  time: { hour: string; minute: string; period: "AM" | "PM" },
) {
  const timePicker = screen.getByRole("group", { name: label });

  fireEvent.change(within(timePicker).getByLabelText("Hour"), {
    target: { value: time.hour },
  });
  fireEvent.change(within(timePicker).getByLabelText("Minute"), {
    target: { value: time.minute },
  });

  const periodToggle = within(timePicker).getByRole("button", {
    name: /selected/i,
  });

  if (!periodToggle.getAttribute("aria-label")?.startsWith(time.period)) {
    fireEvent.click(periodToggle);
  }
}

function getTimePickerValueInput(label: string) {
  const inputId = label.startsWith("Time Available")
    ? "time-available"
    : "time-due";
  const valueInput = document.getElementById(inputId);

  if (!(valueInput instanceof HTMLInputElement)) {
    throw new Error(`Unable to find value input for ${label}`);
  }

  return valueInput;
}

function openCourseScheduleTemplateModal() {
  renderBulkEditActionBarWithModals(2);

  fireEvent.click(screen.getByRole("button", { name: "Set dates" }));
  fireEvent.click(
    screen.getByRole("button", { name: "Course Schedule Template" }),
  );
}

describe("BulkEditActionBar component", () => {
  it("does not render when no activities are selected", () => {
    renderBulkEditActionBar();

    expect(
      screen.queryByRole("toolbar", { name: "Bulk edit selected activities" }),
    ).not.toBeInTheDocument();
  });

  it("renders the bulk edit actions for selected activities", () => {
    renderBulkEditActionBar(2);

    expect(
      screen.getByRole("toolbar", { name: "Bulk edit selected activities" }),
    ).toBeVisible();
    expect(screen.getByText("2 selected")).toBeVisible();
    expect(screen.getByRole("button", { name: "Hide" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Set dates" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Edit Points" })).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Convert to Practice" }),
    ).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Apply Settings template" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Smart Set Up Assistant options" }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remove" })).toBeVisible();
  });

  it("keeps action controls enabled and marks the clicked action active", () => {
    renderBulkEditActionBar(2);

    const hideButton = screen.getByRole("button", { name: "Hide" });
    const setDatesButton = screen.getByRole("button", { name: "Set dates" });
    const moreButton = screen.getByRole("button", {
      name: "More bulk edit actions",
    });
    const removeButton = screen.getByRole("button", { name: "Remove" });

    [hideButton, setDatesButton, moreButton, removeButton].forEach((button) => {
      expect(button).toBeEnabled();
      expect(button).toHaveAttribute("aria-pressed", "false");
    });

    fireEvent.click(hideButton);

    expect(hideButton).toHaveAttribute("aria-pressed", "true");
    expect(setDatesButton).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(moreButton);

    expect(hideButton).toHaveAttribute("aria-pressed", "false");
    expect(moreButton).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(removeButton);

    expect(moreButton).toHaveAttribute("aria-pressed", "false");
    expect(removeButton).toHaveAttribute("aria-pressed", "true");
  });

  it("opens the more actions menu", () => {
    renderBulkEditActionBar(2);

    fireEvent.click(
      screen.getByRole("button", { name: "More bulk edit actions" }),
    );

    expect(
      screen.getByRole("menuitem", { name: "Apply Setting Template" }),
    ).toBeVisible();
    expect(
      screen.getByRole("menuitem", { name: "Edit password" }),
    ).toBeVisible();
    expect(
      screen.getByRole("menuitem", { name: "Edit late policy" }),
    ).toBeVisible();
    expect(
      screen.getByRole("menuitem", { name: "Edit time limit" }),
    ).toBeVisible();
  });

  it("opens the Set Dates modal with the selected activity count", () => {
    renderBulkEditActionBarWithModals(2);

    fireEvent.click(screen.getByRole("button", { name: "Set dates" }));

    expect(
      screen.getByRole("heading", {
        name: "Edit Dates for 2 Activities",
      }),
    ).toBeVisible();
    expect(screen.getByRole("radio", { name: "Select Dates" })).toBeChecked();
    expect(screen.getByLabelText("Date Available")).toBeVisible();
    expect(screen.getByText("Time Due")).toBeVisible();
  });

  it("opens the course schedule template modal from the Set Dates banner", () => {
    renderBulkEditActionBarWithModals(2);

    fireEvent.click(screen.getByRole("button", { name: "Set dates" }));

    expect(
      screen.getByText(
        "Build a course schedule template by selecting meeting days and adding breaks or holidays.",
      ),
    ).toBeVisible();

    fireEvent.click(
      screen.getByRole("button", { name: "Course Schedule Template" }),
    );

    expect(
      screen.getByRole("heading", { name: "Schedule & Breaks" }),
    ).toBeVisible();
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].forEach((day) => {
      expect(screen.getByRole("button", { name: day })).toHaveAttribute(
        "aria-pressed",
        "false",
      );
    });
    expect(screen.queryByText("Summary:", { exact: false })).toBeNull();
  });

  it("advances the course schedule template modal to week template setup", () => {
    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(
      screen.getByRole("heading", { name: "Week Template" }),
    ).toBeVisible();
    expect(screen.getByText("August 2026")).toBeVisible();
    expect(screen.getByText("Week 1 Aug 24 - Aug 30")).toBeVisible();
    expect(
      screen.getByRole("grid", { name: "Week 1 Aug 24 - Aug 30 calendar" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Days only" }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("12 AM")).not.toBeInTheDocument();
    expect(screen.queryByText("11 PM")).not.toBeInTheDocument();
    const availabilityFrame = screen.getByRole("region", {
      name: "Activities with no due date",
    });
    expect(within(availabilityFrame).getByText("No due dates")).toBeVisible();
    expect(
      within(availabilityFrame).getByText("Available start of the week"),
    ).toBeVisible();
    expect(
      within(availabilityFrame).getByText("Introduction Video"),
    ).toBeVisible();
    expect(
      within(availabilityFrame).getByText("Chapter 1 Reading"),
    ).toBeVisible();
    expect(
      within(availabilityFrame).queryByText("20 pts"),
    ).not.toBeInTheDocument();
    expect(
      within(availabilityFrame).queryByText("50 pts"),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Chapter 1")).toBeVisible();
    expect(screen.getByText("Learn it")).toBeVisible();
    expect(screen.getByText("Study it")).toBeVisible();
    expect(screen.getByText("Apply it")).toBeVisible();
    ["Reading", "Video", "Practice", "Quiz", "Homework"].forEach((tag) => {
      expect(screen.queryByText(tag)).not.toBeInTheDocument();
    });

    const addButton = screen.getByRole("button", { name: "Add" });
    const vocabularyQuiz = screen.getByRole("checkbox", {
      name: /Vocabulary Quiz/,
    });
    const chapterReading = screen.getByRole("checkbox", {
      name: /Chapter 1 Reading/,
    });
    const introductionVideo = screen.getByRole("checkbox", {
      name: /Introduction Video/,
    });
    const chapterReview = screen.getByRole("checkbox", {
      name: /Chapter 1 Review/,
    });

    expect(addButton).toBeDisabled();
    expect(vocabularyQuiz).not.toBeChecked();
    expect(chapterReading).toBeChecked();
    expect(chapterReading).toBeDisabled();
    expect(introductionVideo).toBeChecked();
    expect(introductionVideo).toBeDisabled();
    expect(chapterReview).toBeEnabled();

    fireEvent.click(vocabularyQuiz);

    expect(vocabularyQuiz).toBeChecked();
    expect(addButton).toBeEnabled();

    fireEvent.click(screen.getByRole("button", { name: "Back" }));

    expect(
      screen.getByRole("heading", { name: "Schedule & Breaks" }),
    ).toBeVisible();
  });

  it("moves the activity selector through chapters two through six", () => {
    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(
      screen.getByRole("button", { name: "Previous chapter" }),
    ).toBeDisabled();

    [2, 3, 4, 5, 6].forEach((chapterNumber) => {
      fireEvent.click(screen.getByRole("button", { name: "Next chapter" }));

      const activitySelector = screen.getByRole("complementary", {
        name: `Chapter ${chapterNumber} activity selector`,
      });

      expect(screen.getByText(`Chapter ${chapterNumber}`)).toBeVisible();
      expect(
        within(activitySelector).getByRole("checkbox", {
          name: new RegExp(`Chapter ${chapterNumber} Reading`),
        }),
      ).toBeVisible();
      expect(
        screen.getByRole("checkbox", {
          name: new RegExp(`Chapter ${chapterNumber} Review`),
        }),
      ).toBeEnabled();
      expect(
        within(activitySelector).queryByRole("checkbox", {
          name: /Introduction Video/,
        }),
      ).not.toBeInTheDocument();
    });

    expect(screen.getByRole("button", { name: "Next chapter" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Previous chapter" }));

    expect(screen.getByText("Chapter 5")).toBeVisible();
    expect(
      within(
        screen.getByRole("complementary", {
          name: "Chapter 5 activity selector",
        }),
      ).getByRole("checkbox", { name: /Chapter 5 Reading/ }),
    ).toBeVisible();
  });

  it("keeps the selected week when moving between chapters", () => {
    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    fireEvent.click(screen.getByRole("button", { name: "Next week" }));

    expect(screen.getByText("September 2026")).toBeVisible();
    expect(screen.getByText("Week 2 Sep 1 - Sep 7")).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Next chapter" }));

    expect(screen.getByText("Chapter 2")).toBeVisible();
    expect(screen.getByText("September 2026")).toBeVisible();
    expect(screen.getByText("Week 2 Sep 1 - Sep 7")).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Previous chapter" }));

    expect(screen.getByText("Chapter 1")).toBeVisible();
    expect(screen.getByText("September 2026")).toBeVisible();
    expect(screen.getByText("Week 2 Sep 1 - Sep 7")).toBeVisible();
  });

  it("sets a selected quiz on the week calendar and moves to the next week", () => {
    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: /Labor Day/ }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    fireEvent.click(
      screen.getByRole("checkbox", {
        name: /Vocabulary Quiz/,
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByLabelText("Date Available")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Available")).toHaveValue("12:01 AM");
    expect(screen.getByLabelText("Date Due")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");

    updateTimePicker("Time Due", {
      hour: "10",
      minute: "30",
      period: "AM",
    });
    fireEvent.click(screen.getByRole("button", { name: "Set" }));

    expect(
      screen.getByRole("button", {
        name: "Edit Vocabulary Quiz scheduled on 08/24/2026 at 10:30 AM",
      }),
    ).toBeVisible();
    expect(
      screen.getByRole("checkbox", {
        name: /Vocabulary Quiz/,
      }),
    ).toBeDisabled();

    fireEvent.click(
      screen.getByRole("button", {
        name: "Edit Vocabulary Quiz scheduled on 08/24/2026 at 10:30 AM",
      }),
    );

    expect(screen.getByLabelText("Date Available")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Available")).toHaveValue("12:01 AM");
    expect(screen.getByLabelText("Date Due")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Due")).toHaveValue("10:30 AM");

    fireEvent.change(screen.getByLabelText("Date Due"), {
      target: { value: "08/27/2026" },
    });
    updateTimePicker("Time Due", {
      hour: "2",
      minute: "00",
      period: "PM",
    });
    fireEvent.click(screen.getByRole("button", { name: "Set" }));

    expect(
      screen.queryByRole("button", {
        name: "Edit Vocabulary Quiz scheduled on 08/24/2026 at 10:30 AM",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: /Edit Vocabulary Quiz scheduled on 08\/27\/2026 at 2(?::00)? PM/,
      }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Next week" }));

    expect(screen.getByText("September 2026")).toBeVisible();
    expect(screen.getByText("Week 2 Sep 1 - Sep 7")).toBeVisible();
    expect(screen.getByText("Labor Day Holiday")).toBeVisible();

    fireEvent.click(
      screen.getByRole("checkbox", {
        name: /Concept Check/,
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Add" }));

    expect(screen.getByLabelText("Date Available")).toHaveValue("09/01/2026");
    expect(getTimePickerValueInput("Time Available")).toHaveValue("12:01 AM");
    expect(screen.getByLabelText("Date Due")).toHaveValue("09/01/2026");
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");
  }, 10000);

  it("schedules a dragged activity onto a calendar day", () => {
    const dragData: Record<string, string> = {};
    const dataTransfer = {
      dropEffect: "",
      effectAllowed: "",
      getData: (type: string) => dragData[type] ?? "",
      setData: (type: string, value: string) => {
        dragData[type] = value;
      },
    };

    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    const vocabularyQuiz = screen.getByRole("checkbox", {
      name: /Vocabulary Quiz/,
    });
    const vocabularyQuizCard = vocabularyQuiz.closest("label");
    const targetSlot = screen.getByRole("gridcell", {
      name: "WED 26",
    });

    expect(vocabularyQuizCard).not.toBeNull();

    fireEvent.dragStart(vocabularyQuizCard as HTMLElement, { dataTransfer });
    fireEvent.dragOver(targetSlot, { dataTransfer });

    expect(targetSlot).toHaveAttribute("data-drop-target", "true");

    fireEvent.drop(targetSlot, { dataTransfer });

    const scheduledQuiz = screen.getByRole("button", {
      name: "Edit Vocabulary Quiz scheduled on 08/26/2026 at 11:59 PM",
    });

    expect(vocabularyQuiz).toBeChecked();
    expect(vocabularyQuiz).toBeDisabled();
    expect(scheduledQuiz).toHaveAttribute(
      "title",
      "Vocabulary Quiz. Due 08/26/2026 at 11:59 PM",
    );
    expect(scheduledQuiz.style.gridRow).toBe("2 / 3");
    expect(scheduledQuiz.style.getPropertyValue("--event-stack-index")).toBe(
      "0",
    );
    expect(screen.getByLabelText("Date Available")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Available")).toHaveValue("12:01 AM");
    expect(screen.getByLabelText("Date Due")).toHaveValue("08/26/2026");
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");
  });

  it("moves a default no-due activity to the calendar after setting a due date", () => {
    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    const availabilityFrame = screen.getByRole("region", {
      name: "Activities with no due date",
    });
    const chapterReading = within(availabilityFrame).getByRole("button", {
      name: "Edit Chapter 1 Reading available 08/24/2026 with no due date",
    });
    const introductionVideo = within(availabilityFrame).getByRole("button", {
      name: "Edit Introduction Video available 08/24/2026 with no due date",
    });

    fireEvent.click(chapterReading);

    let scheduleForm = screen.getByLabelText("Schedule selected activity");
    expect(within(scheduleForm).getByText("Chapter 1 Reading")).toBeVisible();
    expect(screen.getByLabelText("Date Available")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Available")).toHaveValue("12:01 AM");
    expect(screen.getByLabelText("Date Due")).toHaveValue("");
    expect(screen.getByRole("group", { name: "Time Due" })).toBeVisible();
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");

    fireEvent.click(introductionVideo);

    scheduleForm = screen.getByLabelText("Schedule selected activity");
    expect(within(scheduleForm).getByText("Introduction Video")).toBeVisible();
    expect(screen.getByLabelText("Date Available")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Available")).toHaveValue("12:01 AM");
    expect(screen.getByLabelText("Date Due")).toHaveValue("");
    expect(screen.getByRole("group", { name: "Time Due" })).toBeVisible();
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");

    fireEvent.change(screen.getByLabelText("Date Due"), {
      target: { value: "08/27/2026" },
    });
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");
    fireEvent.click(screen.getByRole("button", { name: "Set" }));

    expect(
      within(availabilityFrame).queryByRole("button", {
        name: "Edit Introduction Video available 08/24/2026 with no due date",
      }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: "Edit Introduction Video scheduled on 08/27/2026 at 11:59 PM",
      }),
    ).toBeVisible();
  });

  it("adds a dragged activity to the no-due frame", () => {
    const dragData: Record<string, string> = {};
    const dataTransfer = {
      dropEffect: "",
      effectAllowed: "",
      getData: (type: string) => dragData[type] ?? "",
      setData: (type: string, value: string) => {
        dragData[type] = value;
      },
    };

    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    const vocabularyQuiz = screen.getByRole("checkbox", {
      name: /Vocabulary Quiz/,
    });
    const vocabularyQuizCard = vocabularyQuiz.closest("label");
    const availabilityFrame = screen.getByRole("region", {
      name: "Activities with no due date",
    });

    expect(vocabularyQuizCard).not.toBeNull();

    fireEvent.dragStart(vocabularyQuizCard as HTMLElement, { dataTransfer });
    fireEvent.dragOver(availabilityFrame, { dataTransfer });

    expect(availabilityFrame).toHaveAttribute("data-drop-target", "true");

    fireEvent.drop(availabilityFrame, { dataTransfer });

    expect(vocabularyQuiz).toBeChecked();
    expect(vocabularyQuiz).toBeDisabled();
    expect(
      within(availabilityFrame).getByRole("button", {
        name: "Edit Vocabulary Quiz available 08/24/2026 with no due date",
      }),
    ).toBeVisible();
    expect(screen.getByLabelText("Date Due")).toHaveValue("");
    expect(screen.getByRole("group", { name: "Time Due" })).toBeVisible();
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");
  });

  it("moves a scheduled calendar activity to another day", () => {
    const dragData: Record<string, string> = {};
    const dataTransfer = {
      dropEffect: "",
      effectAllowed: "",
      getData: (type: string) => dragData[type] ?? "",
      setData: (type: string, value: string) => {
        dragData[type] = value;
      },
    };

    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    const vocabularyQuiz = screen.getByRole("checkbox", {
      name: /Vocabulary Quiz/,
    });
    const vocabularyQuizCard = vocabularyQuiz.closest("label");
    const wednesday = screen.getByRole("gridcell", { name: "WED 26" });

    expect(vocabularyQuizCard).not.toBeNull();

    fireEvent.dragStart(vocabularyQuizCard as HTMLElement, { dataTransfer });
    fireEvent.drop(wednesday, { dataTransfer });

    const scheduledQuiz = screen.getByRole("button", {
      name: "Edit Vocabulary Quiz scheduled on 08/26/2026 at 11:59 PM",
    });
    const friday = screen.getByRole("gridcell", { name: "FRI 28" });

    fireEvent.dragStart(scheduledQuiz, { dataTransfer });
    fireEvent.dragOver(friday, { dataTransfer });

    expect(friday).toHaveAttribute("data-drop-target", "true");

    fireEvent.drop(friday, { dataTransfer });

    expect(
      screen.queryByRole("button", {
        name: "Edit Vocabulary Quiz scheduled on 08/26/2026 at 11:59 PM",
      }),
    ).not.toBeInTheDocument();

    const movedQuiz = screen.getByRole("button", {
      name: "Edit Vocabulary Quiz scheduled on 08/28/2026 at 11:59 PM",
    });

    expect(movedQuiz.style.gridColumn).toBe("5 / 6");
    expect(movedQuiz.style.gridRow).toBe("2 / 3");
    expect(movedQuiz).toHaveAttribute(
      "title",
      "Vocabulary Quiz. Due 08/28/2026 at 11:59 PM",
    );
    expect(screen.queryByLabelText("Date Due")).not.toBeInTheDocument();

    fireEvent.click(movedQuiz);

    expect(screen.getByLabelText("Date Available")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Available")).toHaveValue("12:01 AM");
    expect(screen.getByLabelText("Date Due")).toHaveValue("08/28/2026");
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");
  }, 10000);

  it("stacks dragged activities on the same calendar day", () => {
    const dragData: Record<string, string> = {};
    const dataTransfer = {
      dropEffect: "",
      effectAllowed: "",
      getData: (type: string) => dragData[type] ?? "",
      setData: (type: string, value: string) => {
        dragData[type] = value;
      },
    };

    openCourseScheduleTemplateModal();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    const chapterReview = screen.getByRole("checkbox", {
      name: /Chapter 1 Review/,
    });
    const chapterReviewCard = chapterReview.closest("label");
    const vocabularyQuiz = screen.getByRole("checkbox", {
      name: /Vocabulary Quiz/,
    });
    const vocabularyQuizCard = vocabularyQuiz.closest("label");
    const targetDay = screen.getByRole("gridcell", { name: "WED 26" });

    expect(chapterReview).toBeEnabled();
    expect(chapterReviewCard).not.toBeNull();
    expect(vocabularyQuizCard).not.toBeNull();

    fireEvent.dragStart(chapterReviewCard as HTMLElement, { dataTransfer });
    fireEvent.dragOver(targetDay, { dataTransfer });

    expect(targetDay).toHaveAttribute("data-drop-target", "true");

    fireEvent.drop(targetDay, { dataTransfer });

    fireEvent.dragStart(vocabularyQuizCard as HTMLElement, { dataTransfer });
    fireEvent.dragOver(targetDay, { dataTransfer });
    fireEvent.drop(targetDay, { dataTransfer });

    const scheduledReview = screen.getByRole("button", {
      name: "Edit Chapter 1 Review scheduled on 08/26/2026 at 11:59 PM",
    });
    const scheduledQuiz = screen.getByRole("button", {
      name: "Edit Vocabulary Quiz scheduled on 08/26/2026 at 11:59 PM",
    });

    expect(chapterReview).toBeChecked();
    expect(chapterReview).toBeDisabled();
    expect(vocabularyQuiz).toBeChecked();
    expect(vocabularyQuiz).toBeDisabled();
    expect(scheduledReview).toHaveAttribute(
      "title",
      "Chapter 1 Review. Due 08/26/2026 at 11:59 PM",
    );
    expect(scheduledReview.style.gridColumn).toBe("3 / 4");
    expect(scheduledReview.style.gridRow).toBe("2 / 3");
    expect(scheduledReview.style.getPropertyValue("--event-stack-index")).toBe(
      "0",
    );
    expect(scheduledQuiz.style.gridColumn).toBe("3 / 4");
    expect(scheduledQuiz.style.gridRow).toBe("2 / 3");
    expect(scheduledQuiz.style.getPropertyValue("--event-stack-index")).toBe(
      "1",
    );

    expect(screen.getByLabelText("Date Available")).toHaveValue("08/24/2026");
    expect(getTimePickerValueInput("Time Available")).toHaveValue("12:01 AM");
    expect(screen.getByLabelText("Date Due")).toHaveValue("08/26/2026");
    expect(getTimePickerValueInput("Time Due")).toHaveValue("11:59 PM");
  });

  it("clears selected activities", () => {
    const store = renderBulkEditActionBar(2);

    fireEvent.click(
      screen.getByRole("button", { name: "Clear selected activities" }),
    );

    expect(WorkflowSelectors.getCheckedActivityCount(store.getState())).toBe(0);
    expect(
      screen.queryByRole("toolbar", { name: "Bulk edit selected activities" }),
    ).not.toBeInTheDocument();
  });
});
