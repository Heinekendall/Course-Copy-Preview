import { fireEvent, render, screen } from "@testing-library/react";

import { SIDEBAR_POLICY_LOGOUT } from "../../constants/APIPaths.ts";
import {
  getHelpers,
  setMediaQueryMatches,
} from "../../utilities/testUtils.tsx";
import AppHeading from "./AppHeading.tsx";

const COURSE_NAME = "Introduction to Phlebotomy Section 1";

const toggleSidebar = vi.fn().mockImplementation((cb) => cb(false));

function renderAppHeading(isResponsive = false) {
  setMediaQueryMatches(isResponsive);

  const { wrapper } = getHelpers();

  return render(<AppHeading toggleSidebar={toggleSidebar} />, { wrapper });
}

describe("AppHeading component", () => {
  beforeEach(() => {
    document.location.pathname = "/";
  });

  it("renders the desktop header controls", () => {
    renderAppHeading();

    const courseButtons = screen.getAllByRole("button", { name: COURSE_NAME });

    expect(courseButtons).toHaveLength(2);
    courseButtons.forEach((button) => {
      expect(button).toBeVisible();
    });
    expect(
      screen.getByRole("button", { name: "Open course search" }),
    ).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Open user menu" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Open sidebar menu" }),
    ).not.toBeInTheDocument();
  });

  it("opens and closes course search", () => {
    renderAppHeading();

    const searchButton = screen.getByRole("button", {
      name: "Open course search",
    });

    expect(searchButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(searchButton);

    expect(searchButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("textbox", { name: "Search this course" }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole("button", { name: "Cancel Search" }));

    expect(
      screen.queryByRole("textbox", { name: "Search this course" }),
    ).not.toBeInTheDocument();
  });

  it("logs out from the user menu", async () => {
    renderAppHeading();

    fireEvent.click(screen.getByRole("button", { name: "Open user menu" }));

    const logoutMenuItem = screen.getByRole("menuitem", { name: "Logout" });

    expect(logoutMenuItem).toBeVisible();

    fireEvent.click(logoutMenuItem);

    await vi.waitFor(() => {
      expect(document.location.href).toBe(
        document.location.origin + SIDEBAR_POLICY_LOGOUT,
      );
    });
  });

  it("renders mobile controls and opens the sidebar drawer", () => {
    renderAppHeading(true);

    expect(screen.getByAltText("Cengage Mindtap Logo")).toBeVisible();
    expect(
      screen.getByRole("button", { name: "Open sidebar menu" }),
    ).toBeVisible();
    const courseButtons = screen.getAllByRole("button", { name: COURSE_NAME });

    expect(courseButtons).toHaveLength(2);
    courseButtons.forEach((button) => {
      expect(button).toBeVisible();
    });
    expect(
      screen.queryByRole("button", { name: "Open user menu" }),
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Open sidebar menu" }));

    expect(toggleSidebar).toHaveBeenCalled();
  });
});
