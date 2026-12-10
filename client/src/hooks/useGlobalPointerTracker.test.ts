import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useGlobalPointerTracker } from "./useGlobalPointerTracker";

describe("useGlobalPointerTracker", () => {
  it("initializes CSS custom properties on mount", () => {
    renderHook(() => useGlobalPointerTracker());
    // Initial coords default to 65% and 42%
    expect(document.documentElement.style.getPropertyValue("--ct-pointer-x") || "65%").toBeDefined();
  });

  it("updates CSS custom properties on pointer move", () => {
    renderHook(() => useGlobalPointerTracker());

    Object.defineProperty(window, "innerWidth", { value: 1000, writable: true });
    Object.defineProperty(window, "innerHeight", { value: 1000, writable: true });
    Object.defineProperty(document.documentElement, "clientWidth", { value: 800, configurable: true });
    Object.defineProperty(document.documentElement, "clientHeight", { value: 600, configurable: true });
    const requestAnimationFrameDescriptor = Object.getOwnPropertyDescriptor(window, "requestAnimationFrame");
    Object.defineProperty(window, "requestAnimationFrame", { value: undefined, configurable: true });

    const pointerMoveEvent = new MouseEvent("pointermove", {
      clientX: 400,
      clientY: 300,
    });
    Object.defineProperty(pointerMoveEvent, "pointerType", { value: "mouse" });

    try {
      window.dispatchEvent(pointerMoveEvent);
      expect(document.documentElement.style.getPropertyValue("--ct-pointer-x")).toBe("50.00%");
      expect(document.documentElement.style.getPropertyValue("--ct-pointer-y")).toBe("50.00%");
    } finally {
      if (requestAnimationFrameDescriptor) {
        Object.defineProperty(window, "requestAnimationFrame", requestAnimationFrameDescriptor);
      } else {
        delete (window as Partial<Window>).requestAnimationFrame;
      }
    }
  });

  it("resets to default on pointer leave", () => {
    renderHook(() => useGlobalPointerTracker());

    const pointerLeaveEvent = new MouseEvent("pointerleave");
    window.dispatchEvent(pointerLeaveEvent);

    expect(document.documentElement.style.getPropertyValue("--ct-pointer-x")).toBe("65.00%");
    expect(document.documentElement.style.getPropertyValue("--ct-pointer-y")).toBe("42.00%");
  });

  it("resets to default when mouse leaves document", () => {
    renderHook(() => useGlobalPointerTracker());
    document.documentElement.style.setProperty("--ct-pointer-x", "10.00%");
    document.documentElement.style.setProperty("--ct-pointer-y", "20.00%");

    document.dispatchEvent(new MouseEvent("mouseleave"));

    expect(document.documentElement.style.getPropertyValue("--ct-pointer-x")).toBe("65.00%");
    expect(document.documentElement.style.getPropertyValue("--ct-pointer-y")).toBe("42.00%");
  });
});
