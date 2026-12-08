import express, { Request, Response } from "express";
import { z } from "zod";

export const app = express();

app.use(express.json());

const sumInputSchema = z.object({
    a: z.number(),
    b: z.number(),
});

app.post("/sum", (req: Request, res: Response) => {
    const parsedInput = sumInputSchema.safeParse(req.body);

    if (!parsedInput.success) {
        res.status(400).json({ error: "Invalid input: a and b must be valid numbers" });
        return;
    }

    const { a, b } = parsedInput.data;
    res.json({ sum: a + b });
});
