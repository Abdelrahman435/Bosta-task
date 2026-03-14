import express from "express";
import routes from "./routes";
import helmet from "helmet";
import errorHandler from "./middlewares/error.middleware";
import path from "path";
import swaggerUi from "swagger-ui-express";
import { swaggerDefinition } from "./swagger";

import rateLimit from "express-rate-limit";
import hpp from "hpp";
import cors from "cors";
import compression from "compression";
import cookieParser from "cookie-parser";
import logger from "morgan";

import { basicAuth } from "./middlewares/basicAuth.middleware";

const app = express();

// If running behind Docker/nginx proxy, trust first proxy; otherwise false
// Must not be enabled as plain true with express-rate-limit.
app.set("trust proxy", 1);

// CORS

app.use(
  cors({
    origin: ["http://localhost:3000"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  }),
);

// Security Headers

app.use(helmet());

// Rate Limiting

const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: "Too many requests from this IP, please try again in an hour.",
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api", limiter);

// Body Parsing

app.use(express.json({ limit: "10kb" })); // limit body size

// Prevent HTTP parameter pollution
app.use(hpp());

// Compression

app.use(compression());

// Cookies

app.use(cookieParser());

// Logger

app.use(logger("dev"));

// Static Files

app.use(express.static(path.join(__dirname, "public")));

// Swagger UI

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDefinition));

// Routes

app.use("/api", basicAuth, routes);

// Global Error Handler

app.use(errorHandler);

export default app;
