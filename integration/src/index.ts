import express, { Request, Response } from "express";
import { prismaClient } from "./db";

const MAX_INPUT_VALUE = 1_000_000;

export const app = express();

app.use(express.json());

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.post("/sum", async (req: Request, res: Response) => {
  const { a, b } = req.body ?? {};

  if (
    typeof a !== "number" ||
    typeof b !== "number" ||
    !Number.isInteger(a) ||
    !Number.isInteger(b)
  ) {
    res.status(400).json({ error: "Invalid input: a and b must be integers" });
    return;
  }

  if (a > MAX_INPUT_VALUE || b > MAX_INPUT_VALUE) {
    res
      .status(422)
      .json({ error: "Sorry, numbers greater than 1000000 are not supported" });
    return;
  }

  const answer = a + b;

  const requestRecord = await prismaClient.request.create({
    data: {
      a,
      b,
      answer,
      type: "ADD",
    },
  });

  res.json({ answer, id: requestRecord.id });
});
