import * as React from "react";
import {
  ButtonColor,
  ButtonIconPosition,
  ButtonSize,
  ButtonTextTransform,
  ButtonType,
  ButtonVariant,
  DropdownAlignment,
  DropdownDropDirection,
  DropdownMenuItem,
} from "react-magma-dom";
import {
  BackupTableIcon,
  CalendarTodayIcon,
  CloseIcon,
  DeleteIcon,
  EditIcon,
  MoreVertIcon,
  PasswordIcon,
  RepeatOneIcon,
  TimerIcon,
  ViewCompactIcon,
  VisibilityOffIcon,
  WatchLaterIcon,
} from "react-magma-icons";

import { MODAL_TYPES } from "../../../constants/modalConstants.ts";
import { useAppDispatch, useAppSelector } from "../../../hooks/reduxHooks.ts";
import { ModalsActions } from "../../../store/modals.ts";
import {
  WorkflowActions,
  WorkflowSelectors,
} from "../../../store/workflow/workflow.ts";
import {
  BulkEditActionBarContainer,
  BulkEditActionBarLayer,
  BulkEditActionButton,
  BulkEditActions,
  BulkEditCloseButton,
  BulkEditDivider,
  BulkEditDropdown,
  BulkEditDropdownButton,
  BulkEditDropdownContent,
  BulkEditRemoveButton,
  BulkEditSelectedCount,
  BulkEditSelectionGroup,
} from "./BulkEditActionBar.styled.ts";

const actionIconSize = 16;
const menuIconSize = 24;
const moreBulkEditActionsLabel = "More bulk edit actions";

const actionButtonProps = {
  color: ButtonColor.subtle,
  iconPosition: ButtonIconPosition.left,
  isInverse: true,
  size: ButtonSize.small,
  textTransform: ButtonTextTransform.none,
  type: ButtonType.button,
  variant: ButtonVariant.solid,
} as const;

type BulkAction = {
  icon: React.ReactElement;
  label: string;
};

const primaryActions: BulkAction[] = [
  {
    icon: <VisibilityOffIcon size={actionIconSize} />,
    label: "Hide",
  },
  {
    icon: <CalendarTodayIcon size={actionIconSize} />,
    label: "Set dates",
  },
  {
    icon: <EditIcon size={actionIconSize} />,
    label: "Edit Points",
  },
  {
    icon: <RepeatOneIcon size={actionIconSize} />,
    label: "Convert to Practice",
  },
  {
    icon: <BackupTableIcon size={actionIconSize} />,
    label: "Apply Settings template",
  },
];

const moreActions: BulkAction[] = [
  {
    icon: <ViewCompactIcon size={menuIconSize} />,
    label: "Apply Setting Template",
  },
  {
    icon: <PasswordIcon size={menuIconSize} />,
    label: "Edit password",
  },
  {
    icon: <WatchLaterIcon size={menuIconSize} />,
    label: "Edit late policy",
  },
  {
    icon: <TimerIcon size={menuIconSize} />,
    label: "Edit time limit",
  },
];

export default function BulkEditActionBar() {
  const dispatch = useAppDispatch();
  const [activeAction, setActiveAction] = React.useState<string | null>(null);
  const checkedActivityCount = useAppSelector(
    WorkflowSelectors.getCheckedActivityCount,
  );

  if (checkedActivityCount === 0) return null;

  const handlePrimaryAction = (action: BulkAction) => {
    setActiveAction(action.label);

    if (action.label === "Set dates") {
      dispatch(
        ModalsActions.openModal(MODAL_TYPES.BULK_EDIT_DATES, {
          selectedActivityCount: checkedActivityCount,
        }),
      );
    }
  };

  return (
    <BulkEditActionBarLayer>
      <BulkEditActionBarContainer
        aria-label="Bulk edit selected activities"
        role="toolbar"
      >
        <BulkEditSelectionGroup>
          <BulkEditCloseButton
            aria-label="Clear selected activities"
            color={ButtonColor.subtle}
            icon={<CloseIcon size={actionIconSize} />}
            isInverse
            onClick={() =>
              dispatch(WorkflowActions.clearOutlineViewSelection())
            }
            size={ButtonSize.small}
            type={ButtonType.button}
            variant={ButtonVariant.link}
          />
          <BulkEditSelectedCount>
            {checkedActivityCount} selected
          </BulkEditSelectedCount>
        </BulkEditSelectionGroup>

        <BulkEditDivider aria-hidden="true" />

        <BulkEditActions>
          {primaryActions.map((action) => (
            <BulkEditActionButton
              {...actionButtonProps}
              aria-pressed={activeAction === action.label}
              icon={action.icon}
              key={action.label}
              onClick={() => handlePrimaryAction(action)}
            >
              {action.label}
            </BulkEditActionButton>
          ))}

          <BulkEditDropdown
            alignment={DropdownAlignment.end}
            dropDirection={DropdownDropDirection.up}
            maxHeight={200}
            onOpen={() => setActiveAction(moreBulkEditActionsLabel)}
            width={293}
          >
            <BulkEditDropdownButton
              aria-label={moreBulkEditActionsLabel}
              aria-pressed={activeAction === moreBulkEditActionsLabel}
              color={ButtonColor.subtle}
              icon={<MoreVertIcon size={actionIconSize} />}
              isInverse
              size={ButtonSize.small}
              type={ButtonType.button}
              variant={ButtonVariant.solid}
            />
            <BulkEditDropdownContent>
              {moreActions.map((action) => (
                <DropdownMenuItem
                  icon={action.icon}
                  key={action.label}
                  onClick={() => setActiveAction(moreBulkEditActionsLabel)}
                >
                  {action.label}
                </DropdownMenuItem>
              ))}
            </BulkEditDropdownContent>
          </BulkEditDropdown>
        </BulkEditActions>

        <BulkEditDivider aria-hidden="true" />

        <BulkEditRemoveButton
          {...actionButtonProps}
          aria-pressed={activeAction === "Remove"}
          color={ButtonColor.danger}
          icon={<DeleteIcon size={actionIconSize} />}
          onClick={() => setActiveAction("Remove")}
        >
          Remove
        </BulkEditRemoveButton>
      </BulkEditActionBarContainer>
    </BulkEditActionBarLayer>
  );
}
