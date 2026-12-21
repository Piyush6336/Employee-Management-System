import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import path from "path";
import { fileURLToPath } from "url";
import routes from "./routes/index.js";
import { errorHandler, notFound } from "./middlewares/error.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const frontendDist = path.resolve(__dirname, "../../frontend/dist");
const isProduction = process.env.NODE_ENV === "production";
const app = express();

if (isProduction) app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin: isProduction ? false : process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(
  "/api/auth/login",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
  }),
);
app.use("/api", routes);

// API requests always receive JSON errors. Static assets and client routes are
// handled only after the API router has had a chance to respond.
app.use("/api", notFound);
app.use(express.static(frontendDist));
app.get("*", (req, res, next) => {
  if (req.accepts("html")) return res.sendFile(path.join(frontendDist, "index.html"));
  return next();
});
app.use(notFound);
app.use(errorHandler);
export default app;
