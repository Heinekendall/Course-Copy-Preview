import { Badge, IconButton, magma, styled } from "react-magma-dom";

const previewBlue = "#3f51b5";
const previewBlueLight = "#5c6bc0";
const borderColor = "#d4d4d4";
const itemBorderColor = "#dfdfdf";
const textColor = "#454545";

export const CoursePreviewShell = styled.section`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  margin: ${magma.spaceScale.spacing06};
  overflow: hidden;
  border: 1px solid ${borderColor};
  border-radius: 8px;
  background: ${magma.colors.neutral100};
  color: ${textColor};
  font-family: "Work Sans", Arial, sans-serif;

  @media (max-width: ${magma.breakpoints.small}px) {
    margin: ${magma.spaceScale.spacing03};
  }
`;

export const CoursePreviewHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-shrink: 0;
  padding: 16px 24px;
  border-bottom: 1px solid #e5e7eb;

  @media (max-width: ${magma.breakpoints.small}px) {
    align-items: stretch;
    flex-direction: column;
    padding: 12px;
  }
`;

export const CoursePreviewHeaderStart = styled.div`
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1 1 auto;
  min-width: 0;

  @media (max-width: ${magma.breakpoints.small}px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 12px;
  }
`;

export const CoursePreviewHeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: ${magma.breakpoints.small}px) {
    justify-content: flex-end;
  }
`;

export const CoursePreviewViewTabs = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`;

export const CoursePreviewViewTabsLabel = styled.span`
  color: #4a5565;
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0;
  white-space: nowrap;
`;

export const CoursePreviewViewButton = styled(IconButton)`
  && {
    transition: none;
  }

  &&[aria-selected="false"],
  &&[aria-selected="false"]:hover,
  &&[aria-selected="false"]:focus {
    border-color: ${borderColor};
    background: ${magma.colors.neutral100};
    color: #4a5565;
    box-shadow: none;
  }

  &&[aria-selected="true"],
  &&[aria-selected="true"]:hover,
  &&[aria-selected="true"]:focus {
    border-color: ${previewBlue};
    background: ${magma.colors.neutral100};
    color: ${previewBlue};
    box-shadow: inset 0 0 0 2px ${previewBlue};
  }
`;

export const CoursePreviewModeIndicator = styled(Badge)`
  && {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 24px;
    margin: 0;
    padding: 3px 10px;
    border-color: transparent;
    border-radius: 999px;
    background: ${previewBlueLight};
    color: ${magma.colors.neutral100};
    font-family: "Work Sans", Arial, sans-serif;
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    letter-spacing: 0;
    white-space: nowrap;
  }

  svg {
    flex: 0 0 auto;
  }
`;

export const CoursePreviewActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid ${borderColor};
  border-radius: 8px;
  background: ${magma.colors.neutral100};
  color: #1f2937;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0;
  white-space: nowrap;
  cursor: pointer;

  &[data-variant="apply"] {
    border-color: ${previewBlue};
    background: ${previewBlue};
    color: ${magma.colors.neutral100};
  }

  &:hover,
  &:focus-visible {
    border-color: ${previewBlue};
    box-shadow: 0 0 0 2px rgb(63 81 181 / 16%);
    outline: none;
  }

  svg {
    flex: 0 0 auto;
  }
`;

export const CoursePreviewBody = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 24px;
  min-height: 0;
  padding: 24px 24px 40px;
  overflow: auto;

  @media (max-width: ${magma.breakpoints.small}px) {
    padding: 16px 12px 28px;
  }
`;

export const CoursePreviewWeek = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const CoursePreviewWeekHeader = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  min-height: 76px;
  padding: 16px 8px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  letter-spacing: 0;
  text-align: left;
  cursor: pointer;

  > span:first-of-type {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  svg {
    flex: 0 0 auto;
    color: #0a0a0a;
    transition: transform 120ms ease;
  }

  &[aria-expanded="false"] svg {
    transform: rotate(-90deg);
  }

  &:hover,
  &:focus-visible {
    outline-color: ${previewBlue};
  }
`;

export const CoursePreviewWeekTitle = styled.span`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const CoursePreviewWeekLabel = styled.span`
  color: #0a0a0a;
  font-family: Inter, "Work Sans", Arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: 0;
`;

export const CoursePreviewWeekDates = styled.span`
  color: #4a5565;
  font-family: Inter, "Work Sans", Arial, sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0;
`;

export const CoursePreviewActivityCount = styled.span`
  flex: 0 0 auto;
  color: #4a5565;
  font-family: Inter, "Work Sans", Arial, sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0;
  text-align: right;
  white-space: nowrap;
`;

export const CoursePreviewIndentedGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 36px;

  @media (max-width: ${magma.breakpoints.small}px) {
    padding-left: 18px;
  }
`;

export const CoursePreviewContentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
`;

export const CoursePreviewContentTopic = styled.section`
  padding-left: var(--preview-content-indent, 0);

  & + &,
  & + div,
  div + & {
    margin-top: 8px;
  }

  &[data-depth="1"]:not(:first-child) {
    margin-top: 16px;
  }
`;

export const CoursePreviewContentActivity = styled.div`
  padding-left: var(--preview-content-indent, 0);

  & + &,
  section + & {
    margin-top: 8px;
  }
`;

export const CoursePreviewContentTopicHeader = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  min-height: 56px;
  padding: 8px;
  border: 0;
  border-bottom: 1px solid ${borderColor};
  background: ${magma.colors.neutral100};
  color: inherit;
  font: inherit;
  letter-spacing: 0;
  text-align: left;
  cursor: pointer;

  svg {
    transition: transform 120ms ease;
  }

  &[aria-expanded="false"] svg {
    transform: rotate(-90deg);
  }

  &:hover,
  &:focus-visible {
    outline-color: ${previewBlue};
  }
`;

export const CoursePreviewContentTopicTitle = styled.span`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  overflow: hidden;
  color: ${textColor};
  font-family: "Work Sans", Arial, sans-serif;
  font-size: 20px;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: 0;

  span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  svg {
    flex: 0 0 auto;
    color: #0a0a0a;
  }
`;

export const CoursePreviewContentTopicCount = styled.span`
  flex: 0 0 auto;
  color: ${textColor};
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: 0.16px;
  white-space: nowrap;
`;

export const CoursePreviewWeekDateGroups = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const CoursePreviewDateGroup = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const CoursePreviewDateHeader = styled.div`
  display: flex;
  align-items: center;
  min-height: 56px;
  border-bottom: 1px solid ${borderColor};
`;

export const CoursePreviewDateText = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const CoursePreviewDateNumber = styled.span`
  color: #0a0a0a;
  font-family: Inter, "Work Sans", Arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: 0;
`;

export const CoursePreviewDateDay = styled.span`
  color: #4a5565;
  font-family: Inter, "Work Sans", Arial, sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0;
`;

export const CoursePreviewItem = styled.article`
  display: flex;
  align-items: stretch;
  width: 100%;
  min-height: 56px;
  border: 1px solid ${itemBorderColor};
  background: #f7f7f7;

  &[data-type="reading"] {
    min-height: 84px;
    background: ${magma.colors.neutral100};
  }

  @media (max-width: ${magma.breakpoints.small}px) {
    min-height: 76px;
  }
`;

export const CoursePreviewItemIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 40px;
  width: 40px;
  border-right: 1px solid ${itemBorderColor};
  background: #f7f7f7;
  color: ${textColor};
`;

export const CoursePreviewItemContent = styled.div`
  display: flex;
  justify-content: center;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  padding: 8px;
`;

export const CoursePreviewItemTitle = styled.div`
  overflow-wrap: anywhere;
  color: ${textColor};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  letter-spacing: 0;
`;

export const CoursePreviewDueDateButton = styled.button`
  display: inline;
  width: fit-content;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: #3942b0;
  font: inherit;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: 0.16px;
  text-align: left;
  text-decoration: underline;
  overflow-wrap: anywhere;
  cursor: pointer;

  &[data-muted="true"] {
    color: ${textColor};
    font-weight: 500;
    line-height: normal;
    letter-spacing: 0;
  }

  &:hover,
  &:focus-visible {
    color: ${previewBlue};
    outline-color: ${previewBlue};
  }
`;

export const CoursePreviewActivityType = styled.div`
  color: ${textColor};
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.32px;
`;

export const CoursePreviewPoints = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 40px;
  flex-direction: column;
  min-width: 40px;
  padding: 8px;
  border-left: 1px solid ${borderColor};
  background: #f5f5f5;
  color: ${textColor};
  text-align: center;
  white-space: nowrap;

  strong {
    font-size: 18px;
    line-height: 18px;
  }

  span {
    font-size: 12px;
    line-height: 16px;
  }
`;

export const CoursePreviewSkippedHoliday = styled.article`
  display: flex;
  align-items: stretch;
  width: 100%;
  min-height: 56px;
  border: 1px dashed #9aa4d6;
  background: #f4f6ff;
  color: ${textColor};
`;

export const CoursePreviewSkippedHolidayIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 40px;
  width: 40px;
  border-right: 1px dashed #9aa4d6;
  background: #eef2ff;
  color: ${previewBlue};
`;

export const CoursePreviewSkippedHolidayContent = styled.div`
  display: flex;
  justify-content: center;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  padding: 8px;
`;

export const CoursePreviewSkippedHolidayTitle = styled.div`
  overflow-wrap: anywhere;
  color: ${textColor};
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: 0;
`;

export const CoursePreviewSkippedHolidayDateButton = styled.button`
  display: inline;
  width: fit-content;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: #3942b0;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.32px;
  text-align: left;
  text-decoration: underline;
  overflow-wrap: anywhere;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: ${previewBlue};
    outline-color: ${previewBlue};
  }
`;

export const CoursePreviewSkippedHolidayDeleteButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 40px;
  min-height: 56px;
  padding: 0;
  border: 0;
  border-left: 1px dashed #9aa4d6;
  background: transparent;
  color: #525252;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: rgb(63 81 181 / 10%);
    color: ${previewBlue};
    outline-color: ${previewBlue};
  }
`;

export const CoursePreviewDatePicker = styled.div`
  position: fixed;
  z-index: 1000;
  width: 320px;
  max-height: calc(100vh - 24px);
  overflow: auto;
  border: 1px solid ${borderColor};
  border-radius: 8px;
  background: ${magma.colors.neutral100};
  box-shadow: 0 2px 6px rgb(0 0 0 / 18%);
  color: ${textColor};

  @media (max-width: ${magma.breakpoints.small}px) {
    right: 16px;
    left: 16px !important;
    width: auto;
  }
`;

export const CoursePreviewDatePickerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 40px;
  padding: 8px;
  border-bottom: 1px solid ${borderColor};
  background: #f5f5f5;

  > span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
  }

  > span::after {
    content: "";
    order: 1;
    width: 4px;
    height: 4px;
    border-radius: 999px;
    background: #707070;
  }

  svg {
    color: ${textColor};
  }
`;

export const CoursePreviewDatePickerToday = styled.button`
  order: 2;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${previewBlue};
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0.16px;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    text-decoration: underline;
    outline: none;
  }
`;

export const CoursePreviewDatePickerIconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: ${textColor};
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: rgb(63 63 189 / 10%);
    outline: none;
  }
`;

export const CoursePreviewDatePickerNav = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  padding: 8px;

  > span {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
`;

export const CoursePreviewDatePickerMonthLabel = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 40px;
  padding: 0 8px;
  color: ${textColor};
  font-family: "Work Sans", Arial, sans-serif;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  letter-spacing: 0;
`;

export const CoursePreviewDatePickerCalendar = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 1px;
  padding: 0 8px 8px;
`;

export const CoursePreviewDatePickerDay = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 20px;
  color: #707070;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.32px;
  text-transform: uppercase;
`;

export const CoursePreviewDatePickerCell = styled.div`
  display: flex;
  justify-content: center;
  height: 40px;
`;

export const CoursePreviewDatePickerDateButton = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: ${textColor};
  font: inherit;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  letter-spacing: 0;
  cursor: pointer;

  &[data-muted="true"] {
    color: #707070;
  }

  &[data-selected="true"] {
    background: #292f7c;
    color: ${magma.colors.neutral100};
  }

  &[data-marker="true"]::after {
    position: absolute;
    bottom: 3px;
    left: 50%;
    width: 5px;
    height: 5px;
    border-radius: 999px;
    background: ${previewBlue};
    content: "";
    transform: translateX(-50%);
  }

  &:hover,
  &:focus-visible {
    box-shadow: inset 0 0 0 1px ${previewBlue};
    outline: none;
  }
`;

export const CoursePreviewDatePickerTimeRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px 12px;
  border-top: 1px solid ${borderColor};
  background: #f5f5f5;
  color: ${textColor};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.16px;
`;

export const CoursePreviewDatePickerTimeField = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
  height: 36px;
  padding: 0 8px;
  border: 1px solid #707070;
  border-radius: 6px;
  background: ${magma.colors.neutral100};
  color: #707070;
`;

export const CoursePreviewDatePickerTimeInput = styled.input`
  width: 100%;
  min-width: 0;
  border: 0;
  background: transparent;
  color: ${textColor};
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.16px;

  &:focus {
    outline: none;
  }
`;

export const CoursePreviewDatePickerFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 12px;
  border-top: 1px solid ${borderColor};
  background: #f5f5f5;
`;

export const CoursePreviewDatePickerDone = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 50px;
  min-height: 32px;
  padding: 0 10px;
  border: 1px solid ${borderColor};
  border-radius: 6px;
  background: ${magma.colors.neutral100};
  color: ${textColor};
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.32px;
  text-transform: uppercase;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    border-color: ${previewBlue};
    color: ${previewBlue};
    outline: none;
  }
`;

export const CoursePreviewBreakDatePicker = styled(CoursePreviewDatePicker)`
  width: 604px;
  max-width: calc(100vw - 24px);
  background: ${magma.colors.neutral100};

  @media (max-width: ${magma.breakpoints.small}px) {
    right: 12px;
    left: 12px !important;
    width: auto;
  }
`;

export const CoursePreviewBreakDatePickerPanel = styled.div`
  padding: 8px;
  background: #f5f5f5;
`;

export const CoursePreviewBreakDateFields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 8px;
`;

export const CoursePreviewBreakDateField = styled.div`
  display: grid;
  grid-template-columns: 128px minmax(0, 1fr);
  align-items: center;
  gap: 12px;
  color: ${textColor};
  font-family: "Work Sans", Arial, sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  letter-spacing: 0;

  @media (max-width: ${magma.breakpoints.small}px) {
    grid-template-columns: 1fr;
    gap: 6px;
  }
`;

export const CoursePreviewBreakDateInputShell = styled.span`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 40px;
  padding: 0 8px;
  border: 1px solid #707070;
  border-radius: 8px;
  background: ${magma.colors.neutral100};
  color: #707070;

  svg {
    flex: 0 0 auto;
  }

  &:focus-within {
    border-color: ${previewBlue};
    box-shadow: 0 0 0 2px rgb(63 81 181 / 16%);
  }
`;

export const CoursePreviewBreakDateIconButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #707070;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: rgb(63 81 181 / 10%);
    color: ${previewBlue};
    outline: none;
  }
`;

export const CoursePreviewBreakDateInput = styled.input`
  width: 100%;
  min-width: 0;
  border: 0;
  background: transparent;
  color: ${textColor};
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0.16px;

  &::placeholder {
    color: #707070;
  }

  &:focus {
    outline: none;
  }
`;

export const CoursePreviewBreakDatePickerCalendar = styled.div`
  margin: 4px 8px 0;
  overflow: hidden;
  border: 1px solid ${borderColor};
  border-radius: 8px;
  background: ${magma.colors.neutral100};
`;

export const CoursePreviewBreakDateActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  padding: 16px 8px 8px;
`;

export const CoursePreviewBreakDateCancel = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 92px;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid #3942b0;
  border-radius: 6px;
  background: ${magma.colors.neutral100};
  color: #3942b0;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0;
  text-transform: uppercase;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    box-shadow: 0 0 0 2px rgb(57 66 176 / 16%);
    outline: none;
  }
`;

export const CoursePreviewBreakDateSave = styled(CoursePreviewBreakDateCancel)`
  border-color: #3942b0;
  background: #3942b0;
  color: ${magma.colors.neutral100};
`;
