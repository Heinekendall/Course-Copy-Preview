# Course Preview Prototype Upload

This folder contains only the files needed to share the Instructor Center course-copy preview prototype. It intentionally excludes `node_modules`, `dist`, `.git`, and other generated/local project folders.

## Prototype Entry

Run the existing `mindtap-ui` app, then open:

`http://127.0.0.1:5175/?snapshotId=204465&id=43891916&eISBN=9798214027715`

The flow starts in Instructor Center before the user clicks **Copy Section**.

## What Is Included

- Instructor Center course copy prototype files.
- Learning Path course-entry preview mode files.
- Break/no-class and shifted due-date preview logic.
- Supporting app routing/chrome updates.
- Supporting workflow reducer updates.
- Focused tests for the changed behavior.
- Mock fixture updates needed to show the prototype course data locally.

## What Is Not Included

- `node_modules`
- `dist`
- `.git`
- generated build output
- dependency caches

Those should not be uploaded to GitHub.

## Validation Already Run

- `vitest run src/pages/learning-path/LearningPath.spec.tsx src/pages/instructor-center/InstructorCenterFlow.spec.tsx`
- `tsc -b`
- scoped ESLint and Prettier checks
- `vite build --base="/mindtap-ui/"`

The build passes with existing React 17/module-federation warnings.
