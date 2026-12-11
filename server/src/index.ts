import "dotenv/config";
import express from "express";
import cors from "cors";
import { orderRouter } from "./routes/orderRoutes.js";
import type { Request, Response, NextFunction } from "express";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req,res) => {
    res.json({ok:true})
});
app.use("/api/orders", orderRouter);


app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);                       // full details in the server logs
  res.status(500).json({ ok: false, error: "Something went wrong" });
});
const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT,() => console.log(`Server on http://localhost:${PORT}`));