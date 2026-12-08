import request from "supertest";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { app } from "../index";
import { prismaClient } from "../db";

console.log(prismaClient.sum.create)

vi.mock("../db")



describe("POST /sum", () => {
  let createSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    createSpy = vi.spyOn(prismaClient.sum, "create");
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns the sum of two positive numbers and stores it", async () => {
    createSpy.mockResolvedValueOnce({ id: 1, a: 1, b: 2, result: 3 });

    const res = await request(app).post("/sum").send({ a: 1, b: 2 });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ sum: 3, id: 1 });
    expect(createSpy).toHaveBeenCalledTimes(1);
    expect(createSpy).toHaveBeenCalledWith({
      data: { a: 1, b: 2, result: 3 },
    });
  });

  it("returns the sum of negative and mixed-sign numbers", async () => {
    createSpy.mockResolvedValueOnce({ id: 2, a: -1, b: -2, result: -3 });
    const resNegative = await request(app).post("/sum").send({ a: -1, b: -2 });
    expect(resNegative.status).toBe(200);
    expect(resNegative.body).toEqual({ sum: -3, id: 2 });

    createSpy.mockResolvedValueOnce({ id: 3, a: -5, b: 3, result: -2 });
    const resMixed = await request(app).post("/sum").send({ a: -5, b: 3 });
    expect(resMixed.status).toBe(200);
    expect(resMixed.body).toEqual({ sum: -2, id: 3 });
    expect(createSpy).toHaveBeenCalledTimes(2);
  });

  it("handles zero values correctly", async () => {
    createSpy.mockResolvedValueOnce({ id: 4, a: 0, b: 0, result: 0 });

    const res = await request(app).post("/sum").send({ a: 0, b: 0 });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ sum: 0, id: 4 });
    expect(createSpy).toHaveBeenCalledWith({
      data: { a: 0, b: 0, result: 0 },
    });
  });

  it("handles floating-point numbers", async () => {
    createSpy.mockResolvedValueOnce({ id: 5, a: 0.1, b: 0.2, result: 0.3 });

    const res = await request(app).post("/sum").send({ a: 0.1, b: 0.2 });

    expect(res.status).toBe(200);
    expect(res.body.sum).toBeCloseTo(0.3);
    expect(res.body.id).toBe(5);
    expect(createSpy).toHaveBeenCalledTimes(1);
  });

  it("returns 400 when a or b is missing or not a valid number without calling db", async () => {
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

    expect(createSpy).not.toHaveBeenCalled();
  });
});
