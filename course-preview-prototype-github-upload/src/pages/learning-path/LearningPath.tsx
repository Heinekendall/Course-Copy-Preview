import { styled } from "react-magma-dom";
import { useOutlet, useSearchParams } from "react-router-dom";

import PageTitle from "../../components/PageTitle/PageTitle.tsx";
import { CAN_MANAGE_LPN_ROLES } from "../../constants/roleConstants.ts";
import {
  COURSE_ENTRY_END_DATE_PARAM,
  COURSE_ENTRY_PREVIEW_VIEW_PARAM,
  COURSE_ENTRY_PREVIEW_VIEW_WEEK,
  COURSE_ENTRY_SETUP_PARAM,
  COURSE_ENTRY_SETUP_PREVIEW,
  COURSE_ENTRY_START_DATE_PARAM,
  COURSE_ENTRY_TIME_ZONE_PARAM,
} from "../../constants/routingConstants.ts";
import { useAppSelector } from "../../hooks/reduxHooks.ts";
import { SnapshotSelectors } from "../../store/snapshot/snapshot.ts";
import { UserProfileSelectors } from "../../store/userProfile.ts";
import { WorkflowSelectors } from "../../store/workflow/workflow.ts";
import AddActivityButtonGroup from "./AddActivityButtonGroup/AddActivityButtonGroup.tsx";
import BulkEditActionBar from "./BulkEditActionBar/BulkEditActionBar.tsx";
import CourseEntryPreviewMode from "./CourseEntryPreviewMode/CourseEntryPreviewMode.tsx";
import OutlineView from "./OutlineView/OutlineView.tsx";
import RollingWeekView from "./RollingWeekView/RollingWeekView.tsx";
import TogglesBar from "./TogglesBar/TogglesBar.tsx";

const LearningPathContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
`;

export default function LearningPath() {
  const outlet = useOutlet();
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPane = useAppSelector(WorkflowSelectors.getCurrentPane);
  const { role } = useAppSelector(UserProfileSelectors.getUserProfile);
  const { canManageLPN } = useAppSelector(UserProfileSelectors.getCapabilities);
  const { snapshot } = useAppSelector(SnapshotSelectors.getSnapshotData);
  const shouldShowCourseEntryPreview =
    searchParams.get(COURSE_ENTRY_SETUP_PARAM) === COURSE_ENTRY_SETUP_PREVIEW;
  const previewViewParam = searchParams.get(COURSE_ENTRY_PREVIEW_VIEW_PARAM);
  const initialPreviewView =
    previewViewParam === COURSE_ENTRY_PREVIEW_VIEW_WEEK
      ? COURSE_ENTRY_PREVIEW_VIEW_WEEK
      : undefined;

  if (outlet) return outlet;

  const { isMaster, isReleased } = snapshot;
  const shouldRenderAddActivityButtons = isMaster
    ? !isReleased && CAN_MANAGE_LPN_ROLES.includes(role)
    : canManageLPN;
  const closeCourseEntryPreview = () => {
    const nextSearchParams = new URLSearchParams(searchParams);

    nextSearchParams.delete(COURSE_ENTRY_SETUP_PARAM);
    nextSearchParams.delete(COURSE_ENTRY_START_DATE_PARAM);
    nextSearchParams.delete(COURSE_ENTRY_END_DATE_PARAM);
    nextSearchParams.delete(COURSE_ENTRY_TIME_ZONE_PARAM);
    nextSearchParams.delete(COURSE_ENTRY_PREVIEW_VIEW_PARAM);
    setSearchParams(nextSearchParams, { replace: true });
  };

  if (shouldShowCourseEntryPreview) {
    return (
      <LearningPathContainer>
        <CourseEntryPreviewMode
          courseEndDate={searchParams.get(COURSE_ENTRY_END_DATE_PARAM)}
          courseStartDate={searchParams.get(COURSE_ENTRY_START_DATE_PARAM)}
          courseTimeZone={searchParams.get(COURSE_ENTRY_TIME_ZONE_PARAM)}
          initialPreviewView={initialPreviewView}
          onApply={closeCourseEntryPreview}
          onClose={closeCourseEntryPreview}
        />
      </LearningPathContainer>
    );
  }

  return (
    <LearningPathContainer>
      <PageTitle>Learning Path</PageTitle>
      {shouldRenderAddActivityButtons && <AddActivityButtonGroup />}
      <TogglesBar />
      {currentPane === "outline" && <OutlineView />}
      {currentPane === "rollingWeek" && <RollingWeekView />}
      <BulkEditActionBar />
    </LearningPathContainer>
  );
}
