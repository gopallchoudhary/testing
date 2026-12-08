import express, { Request, Response } from "express";

export const app = express();

app.use(express.json());

app.post("/sum", (req: Request, res: Response) => {
    const { a, b } = req.body ?? {};

    if (
        typeof a !== "number" ||
        typeof b !== "number" ||
        !Number.isFinite(a) ||
        !Number.isFinite(b)
    ) {
        res.status(400).json({ error: "Invalid input: a and b must be valid numbers" });
        return;
    }

    res.json({ sum: a + b });
});
