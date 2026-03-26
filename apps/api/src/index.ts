import "dotenv/config";
import cors from "cors";
import express from "express";
import morgan from "morgan";
import { apiRouter } from "./routes/index.js";

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.json({
    name: "AEO AI Optimization API",
    version: "1.0.0",
    docs: "/api/health"
  });
});

app.use("/api", apiRouter);

app.listen(port, () => {
  console.log(`AEO API listening on port ${port}`);
});
