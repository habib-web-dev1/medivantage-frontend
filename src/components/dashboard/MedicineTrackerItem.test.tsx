import { it, expect, vi, afterEach } from "vitest";
import { render, fireEvent, act, within } from "@testing-library/react";
import { MedicineTrackerItem } from "./MedicineTrackerItem";

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("separates users and resets at local midnight", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 12, 23, 59, 50));
  const items = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: items.get.bind(items),
    setItem: items.set.bind(items),
  });
  const entry = {
    medicineId: "m",
    name: "Sample",
    dosage: "—",
    frequency: "—",
    duration: "2 days",
    doctorName: "Sample",
    prescriptionDate: new Date().toISOString(),
  };
  const view = render(<MedicineTrackerItem userId="a" entry={entry} />);
  const button = () => within(view.container).getByRole("button");
  fireEvent.click(button());
  expect(button()).toBeDisabled();
  view.rerender(<MedicineTrackerItem userId="b" entry={entry} />);
  expect(button()).toBeEnabled();
  view.rerender(<MedicineTrackerItem userId="a" entry={entry} />);
  expect(button()).toBeDisabled();
  act(() => vi.advanceTimersByTime(30000));
  expect(button()).toBeEnabled();
  view.unmount();
});
