import { afterEach, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { queryClient } from "@/lib/queryClient";
import { useSocket } from "./useSocket";

const socket = vi.hoisted(() => ({connected: false, on: vi.fn(), disconnect: vi.fn()}));
vi.mock("socket.io-client", () => ({io: () => socket}));
vi.mock("@/store/authStore", () => ({useAuthStore: () => "test"}));

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it("refreshes visible queues while disconnected and stops polling after reconnect", () => {
  vi.useFakeTimers();
  const visibility = vi.spyOn(document, "visibilityState", "get").mockReturnValue("visible");
  const invalidate = vi.spyOn(queryClient, "invalidateQueries").mockResolvedValue();
  const {unmount} = renderHook(() => useSocket(vi.fn()));
  vi.advanceTimersByTime(30000);
  expect(invalidate).toHaveBeenCalledWith({queryKey:["doctor-appointments"]});
  expect(invalidate).toHaveBeenCalledWith({queryKey:["patient-appointments"]});
  invalidate.mockClear();
  visibility.mockReturnValue("hidden");
  vi.advanceTimersByTime(30000);
  expect(invalidate).not.toHaveBeenCalled();
  socket.connected = true;
  visibility.mockReturnValue("visible");
  socket.on.mock.calls.find(([event]) => event === "connect")![1]();
  expect(invalidate).toHaveBeenCalledTimes(4);
  invalidate.mockClear();
  vi.advanceTimersByTime(30000);
  expect(invalidate).not.toHaveBeenCalled();
  unmount();
  expect(socket.disconnect).toHaveBeenCalledOnce();
});
