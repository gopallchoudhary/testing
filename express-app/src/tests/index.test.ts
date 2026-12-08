import request from "supertest";
import { app } from "../index";

describe("POST /sum", () => {
    it("returns the sum of two positive numbers", async () => {
        const res = await request(app).post("/sum").send({ a: 1, b: 2 });

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ sum: 3 });
    });

    it("returns the sum of negative and mixed-sign numbers", async () => {
        const resNegative = await request(app).post("/sum").send({ a: -1, b: -2 });
        expect(resNegative.status).toBe(200);
        expect(resNegative.body).toEqual({ sum: -3 });

        const resMixed = await request(app).post("/sum").send({ a: -5, b: 3 });
        expect(resMixed.status).toBe(200);
        expect(resMixed.body).toEqual({ sum: -2 });
    });

    it("handles zero values correctly", async () => {
        const res = await request(app).post("/sum").send({ a: 0, b: 0 });

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ sum: 0 });
    });

    it("handles floating-point numbers", async () => {
        const res = await request(app).post("/sum").send({ a: 0.1, b: 0.2 });

        expect(res.status).toBe(200);
        expect(res.body.sum).toBeCloseTo(0.3);
    });

    it("returns 400 when a or b is missing or not a valid number", async () => {
        const missingBody = await request(app).post("/sum").send({});
        expect(missingBody.status).toBe(400);
        expect(missingBody.body).toEqual({
            error: "Invalid input: a and b must be valid numbers",
        });

        const nonNumeric = await request(app).post("/sum").send({ a: "1", b: 2 });
        expect(nonNumeric.status).toBe(400);
        expect(nonNumeric.body).toEqual({
            error: "Invalid input: a and b must be valid numbers",
        });
    });
});
