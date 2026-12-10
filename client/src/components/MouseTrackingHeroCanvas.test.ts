import { describe, expect, it } from "vitest";
import { shortestAngle, stepAngleSpring } from "./MouseTrackingHeroCanvas";

describe("MouseTrackingHeroCanvas spring physics", () => {
  it("computes shortest signed angle across 0/360 wraparound", () => {
    expect(shortestAngle(10, 350)).toBe(20);
    expect(shortestAngle(350, 10)).toBe(-20);
    expect(shortestAngle(90, 90)).toBe(0);
  });

  it("stays stable without diverging or overshooting at low frame rates (30 FPS and 20 FPS)", () => {
    for (const dt of [1 / 120, 1 / 60, 1 / 30, 0.05]) {
      let angle = 0;
      let velocity = 0;
      const target = 90;

      for (let i = 0; i < 60; i++) {
        const next = stepAngleSpring(angle, target, velocity, dt);
        angle = next.angle;
        velocity = next.velocity;
        expect(Number.isFinite(angle)).toBe(true);
        expect(Number.isFinite(velocity)).toBe(true);
        expect(angle).toBeGreaterThanOrEqual(0);
        expect(angle).toBeLessThanOrEqual(90.05);
        expect(Math.abs(velocity)).toBeLessThan(1500);
      }

      expect(Math.abs(shortestAngle(target, angle))).toBeLessThan(0.5);
    }
  });

  it("smoothly crosses the 355 -> 5 degree boundary along the shortest arc", () => {
    let angle = 355;
    let velocity = 0;
    const target = 5;

    for (let i = 0; i < 30; i++) {
      const next = stepAngleSpring(angle, target, velocity, 1 / 60);
      angle = next.angle;
      velocity = next.velocity;
      const distanceFromStart = Math.abs(shortestAngle(angle, 355));
      expect(distanceFromStart).toBeLessThanOrEqual(10.05);
    }

    expect(Math.abs(shortestAngle(target, angle))).toBeLessThan(0.1);
  });
});
