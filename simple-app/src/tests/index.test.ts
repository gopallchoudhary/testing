import { sum } from "../index";

describe("sum", () => {
    it("adds two positive numbers", () => {
        expect(sum(1, 2)).toBe(3);
    });

    it("adds negative numbers", () => {
        expect(sum(-1, -2)).toBe(-3);
        expect(sum(-5, 3)).toBe(-2);
    });

    it("handles zero correctly", () => {
        expect(sum(0, 0)).toBe(0);
        expect(sum(5, 0)).toBe(5);
        expect(sum(0, -5)).toBe(-5);
    });

    it("adds floating-point numbers", () => {
        expect(sum(0.1, 0.2)).toBeCloseTo(0.3);
    });

    
});
