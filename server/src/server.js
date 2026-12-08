import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";
import express from "express";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import aiRoutes from "./routes/ai.routes.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(currentDirectory, "../..");

// Support both locations so an existing local .env file continues to work.
// server/.env takes precedence when both files define the same variable.
dotenv.config({ path: path.join(projectRoot, ".env") });
dotenv.config({
  path: path.join(projectRoot, "server/.env"),
  override: true,
});

const app = express();
const httpServer = createServer(app);
const port = Number(process.env.PORT) || 5000;

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    aiConfigured: Boolean(process.env.GROQ_API_KEY),
  });
});

app.use("/api/ai", aiRoutes);

async function startServer() {
  if (process.env.NODE_ENV === "production") {
    const clientBuild = path.join(projectRoot, "client/dist");

    app.use(express.static(clientBuild));

    app.get("*", (_req, res) => {
      res.sendFile(path.join(clientBuild, "index.html"));
    });
  } else {
    const vite = await createViteServer({
      configFile: path.join(projectRoot, "client/vite.config.js"),
      root: path.join(projectRoot, "client"),
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: "spa",
    });

    app.use(vite.middlewares);
  }

  httpServer.listen(port, "0.0.0.0", () => {
    console.log("StudyCircle is running at http://localhost:" + port);

    if (!process.env.GROQ_API_KEY) {
      console.warn(
        "GROQ_API_KEY was not found. Add it to server/.env or the project-root .env file."
      );
    }
  });
}

startServer().catch((error) => {
  console.error("Could not start StudyCircle:", error);
  process.exit(1);
});