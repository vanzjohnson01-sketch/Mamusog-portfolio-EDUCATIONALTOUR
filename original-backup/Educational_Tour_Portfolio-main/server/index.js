import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tour } from "./data.js";

const app = express();
const port = Number(process.env.PORT) || 3001;
const currentDir = path.dirname(fileURLToPath(import.meta.url));
const projectDir = path.resolve(currentDir, "..");
const distDir = path.join(projectDir, "dist");

app.get("/api/itinerary", (_request, response) => {
  response.json(tour);
});

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static(distDir));
  app.get("*", (_request, response) => {
    response.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(port, "0.0.0.0", () => {
  console.log(`Tour API listening on http://localhost:${port}`);
});
