import { it, expect, vi, afterEach } from "vitest";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { apiClient } from "@/lib/axios";
import { DownloadPrescription } from "./DownloadPrescription";

vi.mock("@/lib/axios", () => ({apiClient: {get: vi.fn()}}));
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("allows another download after a temporary PDF failure", async () => {
  vi.mocked(apiClient.get).mockRejectedValueOnce(new Error("Unavailable"))
    .mockResolvedValueOnce({data: new Blob(["%PDF"], {type:"application/pdf"})});
  const create = vi.fn(() => "blob:fictional");
  const release = vi.fn();
  class FileUrl extends URL {
    static createObjectURL = create;
    static revokeObjectURL = release;
  }
  vi.stubGlobal("URL", FileUrl);
  const save = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
  const view = render(<DownloadPrescription appointmentId="example" pdfUrl="/api/v1/doctor/appointments/example/prescription/download"/>);
  fireEvent.click(view.getByText("Download PDF"));
  fireEvent.click(await view.findByText(/Download failed/));
  await waitFor(() => expect(save).toHaveBeenCalledOnce());
  expect(release).toHaveBeenCalledWith("blob:fictional");
  expect(view.getByText("Download PDF")).toBeEnabled();
});
