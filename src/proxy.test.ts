// @vitest-environment node
import { it, expect } from "vitest";
import { NextRequest } from "next/server";
import { proxy } from "./proxy";

it("preserves the selected doctor through the logged-out redirect", () => {
  const path = "/patient/bookings?doctorId=abc";
  const response = proxy(new NextRequest("https://example.org" + path));
  const url = new URL(response.headers.get("location")!);
  expect(url.pathname).toBe("/login");
  expect(url.searchParams.get("from")).toBe(path);
});
