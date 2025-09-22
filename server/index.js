import express from "express";
import dotenv from "dotenv";
import connectDatabase from "./database/db.js";
import userRoute from "./routes/user.route.js";
import courseRoute from "./routes/course.route.js";
import mediaRoute from "./routes/media.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";

dotenv.config({});

connectDatabase();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
      origin: "http://localhost:5173",
      credentials: true
  })
);
app.use("/api/user", userRoute);
app.use("/api/course", courseRoute);
app.use("/api/media", mediaRoute);

const port = 8080;

app.listen(port, () => {
    console.log(`Server is running on ${port}`);
})