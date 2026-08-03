import {
  Dropdown,
  DropdownButton,
  DropdownContent,
  IconButton,
  magma,
  styled,
} from "react-magma-dom";

const actionBorder = "#5d65cb";
const actionBarBackground = "#292f7c";
const actionBarHover = "#202669";
const actionBarActive = "#151a56";
const selectedCounterBackground = "#cddeff";
const removeBackground = "#d32821";
const removeHover = "#b7251f";
const removeActive = "#7f1714";

const actionButtonStyles = `
  min-width: auto;
  height: 28px;
  min-height: 28px;
  padding: 0 ${magma.spaceScale.spacing02};
  border: 1px solid ${actionBorder};
  border-radius: ${magma.borderRadiusSmall};
  background-color: transparent;
  color: ${magma.colors.neutral100};
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0;
  text-transform: none;
  white-space: nowrap;

  &:hover,
  &:focus {
    background-color: ${actionBarHover};
    border-color: ${actionBorder};
    color: ${magma.colors.neutral100};
  }

  &&[aria-pressed="true"],
  &&[aria-expanded="true"] {
    background-color: ${actionBarActive} !important;
    border-color: ${actionBorder} !important;
    color: ${magma.colors.neutral100} !important;
  }

  &&:active {
    background-color: ${actionBarActive} !important;
  }

  svg {
    flex-shrink: 0;
  }
`;

export const BulkEditActionBarLayer = styled.div`
  position: absolute;
  right: ${magma.spaceScale.spacing04};
  bottom: ${magma.spaceScale.spacing03};
  left: ${magma.spaceScale.spacing04};
  z-index: 20;
  overflow: visible;
  pointer-events: none;

  @media (min-width: ${magma.breakpoints.small}px) {
    right: ${magma.spaceScale.spacing05};
    left: ${magma.spaceScale.spacing05};
  }
`;

export const BulkEditActionBarContainer = styled.div`
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: ${magma.spaceScale.spacing04};
  width: max-content;
  min-width: 100%;
  padding: ${magma.spaceScale.spacing04};
  border-radius: ${magma.borderRadius};
  background-color: ${actionBarBackground};
  box-shadow:
    0 10px 7.5px rgb(0 0 0 / 10%),
    0 4px 3px rgb(0 0 0 / 10%);
`;

export const BulkEditSelectionGroup = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: ${magma.spaceScale.spacing02};
`;

export const BulkEditCloseButton = styled(IconButton)`
  width: 36px;
  height: 28px;
  min-height: 28px;
  padding: 0;
  color: ${magma.colors.neutral100};

  &:hover,
  &:focus {
    background-color: ${actionBarHover};
    color: ${magma.colors.neutral100};
  }
`;

export const BulkEditSelectedCount = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 ${magma.spaceScale.spacing04};
  border-radius: 9999px;
  background-color: ${selectedCounterBackground};
  color: ${actionBarBackground};
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  letter-spacing: 0;
  white-space: nowrap;
`;

export const BulkEditDivider = styled.div`
  flex-shrink: 0;
  width: 1px;
  height: 24px;
  background-color: ${actionBorder};
`;

export const BulkEditActions = styled.div`
  display: flex;
  flex: 1 0 auto;
  align-items: center;
  justify-content: center;
  gap: ${magma.spaceScale.spacing03};
`;

export const BulkEditActionButton = styled(IconButton)`
  ${actionButtonStyles}
`;

export const BulkEditRemoveButton = styled(BulkEditActionButton)`
  border-color: ${removeBackground};
  background-color: ${removeBackground};

  &:hover,
  &:focus {
    border-color: ${removeHover};
    background-color: ${removeHover};
  }

  &&[aria-pressed="true"],
  &&[aria-expanded="true"],
  &&:active {
    border-color: ${removeActive} !important;
    background-color: ${removeActive} !important;
  }
`;

export const BulkEditDropdown = styled(Dropdown)`
  display: flex;
`;

export const BulkEditDropdownButton = styled(DropdownButton)`
  ${actionButtonStyles}
  width: 36px;
  padding: 0;
`;

export const BulkEditDropdownContent = styled(DropdownContent)`
  translate: 0 -12px;
  border: 1px solid ${magma.colors.neutral300};
  border-radius: ${magma.borderRadius};
  box-shadow: 0 2px 6px rgb(0 0 0 / 18%);

  [role="menuitem"] {
    height: 40px;
    padding: ${magma.spaceScale.spacing03} ${magma.spaceScale.spacing05};
    color: ${magma.colors.neutral700};
    font-size: 16px;
    line-height: 24px;
    letter-spacing: 0;
    text-transform: none;
  }
`;
