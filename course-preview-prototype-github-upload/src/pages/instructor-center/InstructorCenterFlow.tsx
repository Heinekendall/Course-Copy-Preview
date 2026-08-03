import * as React from "react";
import {
  AppsIcon,
  BookIcon,
  HelpIcon,
  HomeIcon,
  InfoIcon,
  SettingsIcon,
} from "react-magma-icons";

import {
  APP_PAGES,
  COURSE_ENTRY_END_DATE_PARAM,
  COURSE_ENTRY_PREVIEW_VIEW_PARAM,
  COURSE_ENTRY_PREVIEW_VIEW_WEEK,
  COURSE_ENTRY_SETUP_PARAM,
  COURSE_ENTRY_SETUP_PREVIEW,
  COURSE_ENTRY_START_DATE_PARAM,
  COURSE_ENTRY_TIME_ZONE_PARAM,
} from "../../constants/routingConstants.ts";
import { useAppNavigate } from "../../hooks/routerHooks.ts";
import {
  CopyDialog,
  CourseActionRow,
  CourseCover,
  CourseGroup,
  CourseGroupHeader,
  CourseGroupTitle,
  CourseMeta,
  CourseOutlineButton,
  CourseResourceActions,
  CourseResourceButton,
  CourseSectionBody,
  CourseSectionCard,
  CourseSectionLinkButton,
  CourseSectionList,
  CourseTextButton,
  DialogBody,
  DialogCloseButton,
  DialogFooter,
  DialogHeader,
  DialogPrimaryButton,
  DialogSecondaryButton,
  DialogText,
  EditDialog,
  EditFormGrid,
  FieldGroup,
  FieldHelp,
  InstructorCenterBrand,
  InstructorCenterContent,
  InstructorCenterCourseSearch,
  InstructorCenterFilterRow,
  InstructorCenterFilters,
  InstructorCenterHeader,
  InstructorCenterMain,
  InstructorCenterNav,
  InstructorCenterNavHeading,
  InstructorCenterNavItem,
  InstructorCenterNotice,
  InstructorCenterPrimaryButton,
  InstructorCenterSearch,
  InstructorCenterShell,
  InstructorCenterSidebar,
  InstructorCenterTitle,
  InstructorCenterToolbar,
  InstructorCenterUser,
  InstructorInfo,
  MobileWarning,
  ModalScrim,
} from "./InstructorCenterFlow.styled.ts";

type DialogState = "copy" | "edit" | null;
type CourseSection = {
  courseKey: string;
  dateRange: string;
  id: string;
  sectionName: string;
};

const linuxCourseTitle =
  "CompTIA Linux+ and LPIC-1 Guide to Linux Certification";
const linuxCourseName = "COPY OF (SUMMER 2026) ITN - CompTIA Linux+ and LPIC-1";
const copiedLinuxCourseName = `${linuxCourseName} - Section B`;
const copiedSectionTimeZone = "America/Denver";

const originalSection: CourseSection = {
  courseKey: "MTPPZ97NZB5D",
  dateRange: "6/14/2026 - 8/11/2026",
  id: "linux-original",
  sectionName: linuxCourseName,
};

const copiedSection: CourseSection = {
  courseKey: "MTPP1JG6BDWH",
  dateRange: "8/3/2026 - 12/18/2026",
  id: "linux-copy",
  sectionName: copiedLinuxCourseName,
};

const mtauSection: CourseSection = {
  courseKey: "MTPND465CL6V",
  dateRange: "10/16/2024 - 3/31/2026",
  id: "mtau-original",
  sectionName: "Section 1 MTAU Course",
};

export default function InstructorCenterFlow() {
  const navigate = useAppNavigate();
  const [dialog, setDialog] = React.useState<DialogState>(null);
  const [hasCopiedSection, setHasCopiedSection] = React.useState(false);
  const [sectionName, setSectionName] = React.useState(
    copiedSection.sectionName,
  );
  const [startDate, setStartDate] = React.useState("08/03/2026");
  const [endDate, setEndDate] = React.useState("12/18/2026");

  const newSection: CourseSection = {
    ...copiedSection,
    dateRange: `${toCompactDate(startDate)} - ${toCompactDate(endDate)}`,
    sectionName: sectionName.trim() || copiedSection.sectionName,
  };
  const linuxSections = hasCopiedSection
    ? [newSection, originalSection]
    : [originalSection];

  const openMindTap = () => {
    const previewSearchParams = new URLSearchParams();

    previewSearchParams.set(
      COURSE_ENTRY_SETUP_PARAM,
      COURSE_ENTRY_SETUP_PREVIEW,
    );
    previewSearchParams.set(COURSE_ENTRY_START_DATE_PARAM, startDate);
    previewSearchParams.set(COURSE_ENTRY_END_DATE_PARAM, endDate);
    previewSearchParams.set(
      COURSE_ENTRY_TIME_ZONE_PARAM,
      copiedSectionTimeZone,
    );
    previewSearchParams.set(
      COURSE_ENTRY_PREVIEW_VIEW_PARAM,
      COURSE_ENTRY_PREVIEW_VIEW_WEEK,
    );

    navigate({
      pathname: APP_PAGES.LearningPath,
      search: previewSearchParams.toString(),
    });
  };

  return (
    <InstructorCenterShell>
      <InstructorCenterSidebar aria-label="Instructor Center navigation">
        <InstructorCenterUser>
          <span aria-hidden="true">K</span>
          <span>Kendall Heine</span>
        </InstructorCenterUser>
        <InstructorCenterNav>
          <InstructorCenterNavHeading>Main Menu</InstructorCenterNavHeading>
          <InstructorCenterNavItem>
            <HomeIcon size={18} />
            My Home
          </InstructorCenterNavItem>
          <InstructorCenterNavItem>
            <BookIcon size={18} />
            My Library
          </InstructorCenterNavItem>
          <InstructorCenterNavItem active>
            <AppsIcon size={18} />
            My Courses
          </InstructorCenterNavItem>
          <InstructorCenterNavItem>
            <SettingsIcon size={18} />
            Professional Development
          </InstructorCenterNavItem>
          <InstructorCenterNavItem>
            <HelpIcon size={18} />
            Help
          </InstructorCenterNavItem>
        </InstructorCenterNav>
      </InstructorCenterSidebar>

      <InstructorCenterMain>
        <InstructorCenterNotice>
          <span>
            Teaching with a Cengage online homework solution?{" "}
            <u>
              Learn how to create and manage your course(s) in the Cengage
              Instructor Center.
            </u>
          </span>
          <span aria-hidden="true">x</span>
        </InstructorCenterNotice>

        <InstructorCenterHeader>
          <InstructorCenterBrand>
            <InfoIcon size={28} />
            Instructor Center
          </InstructorCenterBrand>
          <InstructorCenterSearch>
            <input
              aria-label="Search by title, author, ISBN, or keyword"
              placeholder="Search by title, author, ISBN, or keyword"
            />
          </InstructorCenterSearch>
        </InstructorCenterHeader>

        <MobileWarning>
          This copy flow is optimized for the desktop Instructor Center
          experience.
        </MobileWarning>

        <InstructorCenterContent>
          <InstructorCenterToolbar>
            <InstructorCenterTitle>My Courses</InstructorCenterTitle>
            <InstructorCenterPrimaryButton type="button">
              + Create Course
            </InstructorCenterPrimaryButton>
          </InstructorCenterToolbar>

          <InstructorCenterFilterRow>
            <InstructorCenterCourseSearch>
              <input
                aria-label="Search courses and sections"
                placeholder="Search courses and sections"
              />
            </InstructorCenterCourseSearch>
            <InstructorCenterFilters aria-hidden="true">
              <span>All</span>
              <span>All Titles</span>
              <span>Recently Created</span>
            </InstructorCenterFilters>
          </InstructorCenterFilterRow>

          <CourseGroup>
            <CourseGroupHeader>
              <CourseGroupTitle>{linuxCourseTitle}</CourseGroupTitle>
              <span aria-hidden="true">...</span>
            </CourseGroupHeader>
            <CourseSectionList>
              {linuxSections.map((section) => (
                <CourseSectionRow
                  key={section.id}
                  section={section}
                  onCopy={() => setDialog("copy")}
                  onEdit={() => setDialog("edit")}
                  onOpenMindTap={
                    section.id === copiedSection.id ? openMindTap : undefined
                  }
                />
              ))}
            </CourseSectionList>
          </CourseGroup>

          <CourseGroup>
            <CourseGroupHeader>
              <CourseGroupTitle>MTAU Course</CourseGroupTitle>
              <span aria-hidden="true">...</span>
            </CourseGroupHeader>
            <CourseSectionList>
              <CourseSectionRow
                section={mtauSection}
                onCopy={() => setDialog("copy")}
                onEdit={() => setDialog("edit")}
              />
            </CourseSectionList>
          </CourseGroup>
        </InstructorCenterContent>
      </InstructorCenterMain>

      {dialog === "copy" && (
        <ModalScrim>
          <CopyDialog
            aria-modal="true"
            role="dialog"
            aria-labelledby="copy-section-title"
          >
            <DialogHeader>
              <h2 id="copy-section-title">Copy Section</h2>
              <DialogCloseButton
                aria-label="Close Copy Section"
                onClick={() => setDialog(null)}
                type="button"
              >
                x
              </DialogCloseButton>
            </DialogHeader>
            <DialogBody>
              <DialogText>
                All settings and dates will be copied to new sections and can be
                updated after they have been copied.
              </DialogText>
              <FieldGroup>
                Number of Copies
                <input aria-label="Number of Copies" defaultValue="1" />
              </FieldGroup>
            </DialogBody>
            <DialogFooter>
              <DialogSecondaryButton
                onClick={() => setDialog(null)}
                type="button"
              >
                Cancel
              </DialogSecondaryButton>
              <DialogPrimaryButton
                onClick={() => setDialog("edit")}
                type="button"
              >
                Copy
              </DialogPrimaryButton>
            </DialogFooter>
          </CopyDialog>
        </ModalScrim>
      )}

      {dialog === "edit" && (
        <ModalScrim>
          <EditDialog
            aria-modal="true"
            role="dialog"
            aria-labelledby="edit-section-title"
          >
            <DialogHeader>
              <h2 id="edit-section-title">Edit Section Details</h2>
              <DialogCloseButton
                aria-label="Close Edit Section Details"
                onClick={() => setDialog(null)}
                type="button"
              >
                x
              </DialogCloseButton>
            </DialogHeader>
            <DialogBody>
              <DialogText>* Indicates required field</DialogText>
              <EditFormGrid>
                <FieldGroup>
                  Section Name *
                  <input
                    aria-label="Section Name"
                    onChange={(event) => setSectionName(event.target.value)}
                    value={sectionName}
                  />
                  <FieldHelp>36 characters left</FieldHelp>
                </FieldGroup>
                <FieldGroup>
                  Start Date *<FieldHelp>Format: MM/DD/YYYY</FieldHelp>
                  <input
                    aria-label="Start Date"
                    onChange={(event) => setStartDate(event.target.value)}
                    value={startDate}
                  />
                </FieldGroup>
                <FieldGroup>
                  End Date *<FieldHelp>Format: MM/DD/YYYY</FieldHelp>
                  <input
                    aria-label="End Date"
                    onChange={(event) => setEndDate(event.target.value)}
                    value={endDate}
                  />
                </FieldGroup>
                <FieldGroup>
                  Time Zone
                  <select
                    aria-label="Time Zone"
                    defaultValue={copiedSectionTimeZone}
                  >
                    <option value={copiedSectionTimeZone}>
                      (GMT-06:00) America/Denver
                    </option>
                  </select>
                </FieldGroup>
                <InstructorInfo>
                  <h3>Instructor Information</h3>
                  <strong>Primary Instructor</strong>
                  <div>kendall.heine@cengage.com</div>
                  <InstructorCenterPrimaryButton type="button">
                    + Add Instructor or TA
                  </InstructorCenterPrimaryButton>
                </InstructorInfo>
              </EditFormGrid>
            </DialogBody>
            <DialogFooter>
              <DialogSecondaryButton
                onClick={() => setDialog(null)}
                type="button"
              >
                Cancel
              </DialogSecondaryButton>
              <DialogPrimaryButton
                onClick={() => {
                  setHasCopiedSection(true);
                  setDialog(null);
                }}
                type="button"
              >
                Save
              </DialogPrimaryButton>
            </DialogFooter>
          </EditDialog>
        </ModalScrim>
      )}
    </InstructorCenterShell>
  );
}

function CourseSectionRow({
  section,
  onCopy,
  onEdit,
  onOpenMindTap,
}: {
  section: CourseSection;
  onCopy: () => void;
  onEdit: () => void;
  onOpenMindTap?: () => void;
}) {
  return (
    <CourseSectionCard>
      <CourseCover aria-hidden="true">Linux+</CourseCover>
      <CourseSectionBody>
        <CourseSectionLinkButton
          onClick={onOpenMindTap}
          type="button"
          disabled={!onOpenMindTap}
        >
          {section.sectionName}
        </CourseSectionLinkButton>
        <CourseMeta>
          <div>Course Key: {section.courseKey}</div>
          <div>
            <strong>Primary Instructor:</strong> Kendall Heine
          </div>
          <div>
            <strong>Section Dates:</strong> {section.dateRange}
          </div>
        </CourseMeta>
        <CourseActionRow>
          <CourseOutlineButton onClick={onCopy} type="button">
            Copy Section
          </CourseOutlineButton>
          <CourseTextButton onClick={onEdit} type="button">
            Edit Section
          </CourseTextButton>
          <CourseTextButton type="button">Delete Section</CourseTextButton>
        </CourseActionRow>
      </CourseSectionBody>
      <CourseResourceActions>
        <CourseResourceButton type="button">
          Student Instructions
        </CourseResourceButton>
        <CourseResourceButton type="button">
          Instructor Resources
        </CourseResourceButton>
      </CourseResourceActions>
    </CourseSectionCard>
  );
}

function toCompactDate(value: string) {
  const [month, day, year] = value.split("/");

  if (!month || !day || !year) return value;

  return `${Number(month)}/${Number(day)}/${year}`;
}
