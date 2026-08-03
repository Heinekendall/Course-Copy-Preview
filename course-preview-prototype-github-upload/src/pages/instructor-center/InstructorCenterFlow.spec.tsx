import { fireEvent, render, screen } from "@testing-library/react";
import {
  createMemoryRouter,
  RouterProvider,
  useLocation,
} from "react-router-dom";

import InstructorCenterFlow from "./InstructorCenterFlow.tsx";

describe("InstructorCenterFlow", () => {
  it("starts before copy section and opens MindTap after the copy flow", () => {
    const initialSearch = "?snapshotId=204465&id=43891916&eISBN=9798214027715";
    const mindTapSearch = `${initialSearch}&courseEntrySetup=preview&courseStartDate=08%2F03%2F2026&courseEndDate=12%2F18%2F2026&courseTimeZone=America%2FDenver&courseEntryPreviewView=week`;
    const copiedSectionName =
      "COPY OF (SUMMER 2026) ITN - CompTIA Linux+ and LPIC-1 - Section B";
    const router = createMemoryRouter(
      [
        { path: "/", element: <InstructorCenterFlow /> },
        { path: "/learning-path", element: <MindTapRoute /> },
      ],
      { initialEntries: [`/${initialSearch}`] },
    );

    render(<RouterProvider router={router} />);

    expect(screen.getByRole("heading", { name: "My Courses" })).toBeVisible();
    expect(
      screen.getByRole("heading", {
        name: "CompTIA Linux+ and LPIC-1 Guide to Linux Certification",
      }),
    ).toBeVisible();
    expect(
      screen.getByRole("button", {
        name: "COPY OF (SUMMER 2026) ITN - CompTIA Linux+ and LPIC-1",
      }),
    ).toBeVisible();
    expect(screen.getByText("Course Key: MTPPZ97NZB5D")).toBeVisible();
    expect(screen.getByText(/6\/14\/2026 - 8\/11\/2026/)).toBeVisible();
    expect(
      screen.queryByRole("button", { name: copiedSectionName }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("dialog", { name: "Copy Section" }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "Copy Section" })[0]);

    expect(screen.getByRole("dialog", { name: "Copy Section" })).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Copy" }));

    expect(
      screen.getByRole("dialog", { name: "Edit Section Details" }),
    ).toBeVisible();
    expect(screen.getByLabelText("Section Name")).toHaveValue(
      copiedSectionName,
    );

    fireEvent.click(screen.getByRole("button", { name: "Save" }));

    const copiedMindTapCourse = screen.getByRole("button", {
      name: copiedSectionName,
    });

    expect(copiedMindTapCourse).toBeVisible();

    fireEvent.click(copiedMindTapCourse);

    expect(router.state.location.pathname).toBe("/learning-path");
    expect(router.state.location.search).toBe(mindTapSearch);
    expect(screen.getByText(`MindTap ${mindTapSearch}`)).toBeVisible();
  });
});

function MindTapRoute() {
  const location = useLocation();

  return <div>MindTap {location.search}</div>;
}
