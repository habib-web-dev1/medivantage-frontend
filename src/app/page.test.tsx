import { it, expect } from "vitest";
import { render, fireEvent, within } from "@testing-library/react";
import Home from "./page";

it("retains the same sample visit across roles and separates completed records", () => {
  const page = within(render(<Home />).container);
  fireEvent.click(page.getByText("Doctor"));
  expect(page.getByText("Arif Khan")).toBeVisible();
  fireEvent.click(page.getByText("Confirm sample request"));
  fireEvent.click(page.getByText("Patient"));
  expect(page.getByText("Appointment confirmed")).toBeVisible();
  expect(page.getByText("15 May")).toBeVisible();
  fireEvent.click(page.getByText("View completed visit"));
  expect(page.getByText("12 May")).toBeVisible();
  expect(page.getByText("Sample prescription")).toHaveAttribute(
    "href",
    "/sample-visit.pdf",
  );
  fireEvent.click(page.getByText("Reset"));
  expect(page.getByText(/Awaiting confirmation/)).toBeVisible();
});
