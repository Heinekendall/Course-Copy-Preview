import { magma, styled } from "react-magma-dom";

const instructorNavy = "#191d58";
const instructorBlue = "#2b33b7";
const instructorBorder = "#d6d6d6";
const instructorText = "#303030";

export const InstructorCenterShell = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f7f7f7;
  color: ${instructorText};
  font-family: Arial, Helvetica, sans-serif;
`;

export const InstructorCenterSidebar = styled.aside`
  flex: 0 0 230px;
  background: ${instructorNavy};
  color: #ffffff;
`;

export const InstructorCenterUser = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 64px;
  padding: 0 20px;
  border-bottom: 1px solid rgb(255 255 255 / 20%);
  font-size: 12px;
  font-weight: 700;
`;

export const InstructorCenterNav = styled.nav`
  padding: 20px 0;
`;

export const InstructorCenterNavHeading = styled.div`
  padding: 0 20px 16px;
  color: rgb(255 255 255 / 70%);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
`;

export const InstructorCenterNavItem = styled.div<{ active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 58px;
  padding: 0 20px;
  border-left: 4px solid ${({ active }) => (active ? "#f4d03f" : "transparent")};
  background: ${({ active }) => (active ? "#20256b" : "transparent")};
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
`;

export const InstructorCenterMain = styled.main`
  flex: 1;
  min-width: 0;
  background: #f7f7f7;
`;

export const InstructorCenterNotice = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 46px;
  padding: 0 24px;
  border-bottom: 1px solid #99c7dd;
  background: #dff2fc;
  color: #006298;
  font-size: 14px;
  line-height: 20px;
`;

export const InstructorCenterHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 62px;
  padding: 0 24px;
  border-bottom: 1px solid ${instructorBorder};
  background: #ffffff;
  box-shadow: 0 1px 3px rgb(0 0 0 / 16%);
`;

export const InstructorCenterBrand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: ${instructorBlue};
  font-size: 26px;
  font-weight: 700;
  line-height: 32px;
`;

export const InstructorCenterSearch = styled.div`
  width: min(370px, 40vw);

  input {
    width: 100%;
    height: 40px;
    padding: 0 42px 0 14px;
    border: 1px solid #9b9b9b;
    border-radius: 6px;
    color: ${instructorText};
    font-size: 14px;
    letter-spacing: 0;
  }
`;

export const InstructorCenterContent = styled.div`
  padding: 42px 38px 56px;
`;

export const InstructorCenterToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
`;

export const InstructorCenterTitle = styled.h1`
  margin: 0;
  color: ${instructorBlue};
  font-size: 34px;
  font-weight: 400;
  line-height: 42px;
  letter-spacing: 0;
`;

export const InstructorCenterPrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 32px;
  padding: 0 20px;
  border: 1px solid ${instructorBlue};
  border-radius: 4px;
  background: ${instructorBlue};
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
  cursor: pointer;

  &:hover,
  &:focus {
    background: #1f278f;
  }
`;

export const InstructorCenterFilterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
`;

export const InstructorCenterCourseSearch = styled(InstructorCenterSearch)`
  width: 306px;
`;

export const InstructorCenterFilters = styled.div`
  display: flex;
  align-items: center;
  gap: 34px;
  color: ${instructorBlue};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
`;

export const CourseGroup = styled.section`
  border: 1px solid ${instructorBorder};
  background: #ffffff;

  & + & {
    margin-top: 28px;
  }
`;

export const CourseGroupHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 74px;
  padding: 0 22px;
  border-bottom: 1px solid ${instructorBorder};
`;

export const CourseGroupTitle = styled.h2`
  margin: 0;
  color: ${instructorText};
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: 0;
`;

export const CourseSectionList = styled.div`
  padding: 20px;
`;

export const CourseSectionCard = styled.article`
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr) auto;
  gap: 18px;
  min-height: 136px;
  padding: 14px 18px;
  border: 1px solid ${instructorBorder};
  border-radius: 4px;
  background: #ffffff;

  & + & {
    margin-top: 16px;
  }
`;

export const CourseCover = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 86px;
  height: 106px;
  border: 1px solid #d9d9d9;
  background:
    linear-gradient(155deg, rgb(0 96 130 / 20%), transparent 46%),
    linear-gradient(25deg, rgb(86 17 88 / 22%), transparent 48%), #f7fbfc;
  color: #8e1164;
  font-size: 13px;
  font-weight: 700;
  line-height: 16px;
  text-align: center;
`;

export const CourseSectionBody = styled.div`
  min-width: 0;
`;

export const CourseSectionLinkButton = styled.button`
  display: inline;
  margin: 0 0 16px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #0033a1;
  font-size: 14px;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: 0;
  text-align: left;
  text-decoration: underline;
  cursor: pointer;
`;

export const CourseMeta = styled.div`
  color: ${instructorText};
  font-size: 13px;
  line-height: 19px;
  letter-spacing: 0;

  strong {
    font-weight: 700;
  }
`;

export const CourseActionRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
`;

export const CourseTextButton = styled.button`
  min-height: 30px;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${instructorBlue};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
  cursor: pointer;

  &:hover,
  &:focus {
    text-decoration: underline;
  }
`;

export const CourseOutlineButton = styled(CourseTextButton)`
  padding: 0 14px;
  border: 2px solid #0076ce;
  border-radius: 999px;
  color: #0076ce;

  &:hover,
  &:focus {
    background: #eaf6ff;
    text-decoration: none;
  }
`;

export const CourseResourceActions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
  padding-top: 44px;
`;

export const CourseResourceButton = styled.button`
  min-width: 176px;
  min-height: 32px;
  padding: 0 14px;
  border: 1px solid ${instructorBlue};
  border-radius: 6px;
  background: #ffffff;
  color: ${instructorBlue};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
`;

export const ModalScrim = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 42px;
  background: rgb(0 0 0 / 60%);
`;

export const CopyDialog = styled.div`
  width: 300px;
  border-radius: 6px;
  background: #ffffff;
  box-shadow: 0 2px 8px rgb(0 0 0 / 35%);
`;

export const EditDialog = styled(CopyDialog)`
  width: 754px;
`;

export const DialogHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 56px;
  padding: 0 24px;
  border-bottom: 2px solid #0076ce;

  h2 {
    margin: 0;
    color: ${instructorText};
    font-size: 19px;
    font-weight: 700;
    line-height: 24px;
    letter-spacing: 0;
  }
`;

export const DialogCloseButton = styled.button`
  border: 0;
  background: transparent;
  color: ${instructorBlue};
  font-size: 26px;
  line-height: 26px;
  cursor: pointer;
`;

export const DialogBody = styled.div`
  padding: 28px 24px;
`;

export const DialogText = styled.p`
  margin: 0 0 30px;
  color: ${instructorText};
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0;
`;

export const FieldGroup = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  color: ${instructorText};
  font-size: 13px;
  font-weight: 700;
  line-height: 18px;
  letter-spacing: 0;

  input,
  select {
    height: 40px;
    padding: 0 10px;
    border: 1px solid #777777;
    border-radius: 6px;
    color: ${instructorText};
    font-size: 14px;
    letter-spacing: 0;
  }
`;

export const FieldHelp = styled.span`
  color: ${instructorText};
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
`;

export const EditFormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px 40px;

  > label:first-of-type,
  > label:nth-of-type(4) {
    grid-column: 1 / -1;
  }
`;

export const InstructorInfo = styled.div`
  grid-column: 1 / -1;
  color: ${instructorText};
  font-size: 14px;
  line-height: 20px;

  h3 {
    margin: 0 0 10px;
    font-size: 14px;
    font-weight: 700;
    line-height: 20px;
  }
`;

export const DialogFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 0 24px 24px;
`;

export const DialogSecondaryButton = styled.button`
  min-width: 96px;
  min-height: 40px;
  border: 1px solid ${instructorBlue};
  border-radius: 6px;
  background: #ffffff;
  color: ${instructorBlue};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0;
  text-transform: uppercase;
  cursor: pointer;
`;

export const DialogPrimaryButton = styled(DialogSecondaryButton)`
  background: ${instructorBlue};
  color: #ffffff;
`;

export const MobileWarning = styled.div`
  display: none;

  @media (max-width: ${magma.breakpoints.medium}px) {
    display: block;
    padding: 12px 16px;
    background: #fff7d6;
    color: #5f4700;
    font-size: 13px;
    line-height: 18px;
  }
`;
