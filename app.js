import express from "express";
import dotenv from "dotenv";
import hpp from "hpp";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import { notfound, errorHandler } from "./Middleware/error.js";
import passport from "./config/Passport.js";
import connectDB from "./config/ConnectDB.js";
import AuthRoutes from "./Routes/AuthRoute.js";
import ProductRoutes from "./Routes/ProductRoute.js";
import CategoryRoutes from "./Routes/CategoryRoute.js";
import ApplicationRoutes from "./Routes/ApplicationRoute.js";
import ContactRoutes from "./Routes/ContactRoute.js";

dotenv.config({ path: "./config.env" });
connectDB();

const app = express();

app.use(helmet());
app.use(hpp());
app.use(cors());

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "please try again later.",
  })
);

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use(express.json());

app.use(passport.initialize());
app.use(passport.session());

app.use("/api/v1/auth", AuthRoutes);
app.use("/api/v1/product", ProductRoutes);
app.use("/api/v1/category", CategoryRoutes);
app.use("/api/v1/contact", ContactRoutes);
app.use("/api/v1/Application-from", ApplicationRoutes);

app.use(notfound);
app.use(errorHandler);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
