import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import dashboardRoutes from "./routes/dashboard";
import recordRoutes from "./routes/records";
import userRoutes from "./routes/users";
import { mockAuth } from "./middleware/auth";
import { errorHandler } from "./middleware/errorHandler";
import { notFoundHandler } from "./middleware/notFound";

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", mockAuth);

app.get("/api/me", (req, res) => {
  res.json({ data: req.currentUser });
});

app.get("/", (req, res) => {
  res.json("Server is running");
});

app.use("/api/users", userRoutes);
app.use("/api/records", recordRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
