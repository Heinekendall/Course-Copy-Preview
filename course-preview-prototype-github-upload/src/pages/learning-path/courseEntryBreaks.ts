export type CourseEntryBreak = {
  dateText: string;
  endDate?: string;
  id: string;
  name: string;
  startDate: string;
};

export const defaultCourseEntryBreaks: CourseEntryBreak[] = [
  {
    dateText: "Monday, Sep 7, 2026",
    id: "labor-day",
    name: "Labor Day",
    startDate: "09/07/2026",
  },
  {
    dateText: "Monday, October 12, 2026",
    id: "indigenous-peoples-day",
    name: "Indigenous Peoples' Day / Columbus Day",
    startDate: "10/12/2026",
  },
  {
    dateText: "Wednesday, November 11, 2026",
    id: "veterans-day",
    name: "Veterans Day",
    startDate: "11/11/2026",
  },
  {
    dateText: "Thursday, November 26, 2026",
    id: "thanksgiving-day",
    name: "Thanksgiving Day",
    startDate: "11/26/2026",
  },
];
