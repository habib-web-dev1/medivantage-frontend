import { describe, expect, it } from "vitest";
import { render, within, fireEvent } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BookingForm } from "./BookingForm";

function picker(id?: string) {
  const client = new QueryClient();
  client.setQueryData(["doctors"], {
    data: [{ id: "a", firstName: "Sara", lastName: "Rahman" }],
  });
  return within(
    render(
      <QueryClientProvider client={client}>
        <BookingForm initialDoctorId={id} />
      </QueryClientProvider>,
    ).container,
  );
}

describe("directory handoff", () => {
  it("accepts a preselected doctor and advances", () => {
    const form = picker("a");
    fireEvent.click(form.getByText("Next"));
    expect(form.getByText("Time Slot")).toBeInTheDocument();
  });
  it("keeps the picker usable for an unavailable doctor", () => {
    const form = picker("stale");
    expect(form.getByRole("alert")).toHaveTextContent("unavailable");
    expect(form.getByText("Next")).toBeDisabled();
    fireEvent.click(form.getByText(/Sara/));
    expect(form.getByText("Next")).toBeEnabled();
  });
  it("requires a choice for direct entry", () => {
    expect(picker().getByText("Next")).toBeDisabled();
  });
});
