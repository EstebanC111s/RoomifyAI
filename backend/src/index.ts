import express from "express";
import cors from "cors";
import "dotenv/config";
import { generateRouter } from "./routes/generate";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(
  cors({
    origin: "http://localhost:3000",
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("API OK");
});

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "roomify-api",
    port: PORT,
  });
});

app.use("/api/generate", generateRouter);

app.listen(PORT, () => {
  console.log(`🚀 Roomify API running on port ${PORT}`);
});