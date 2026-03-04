import "dotenv/config";
import express from "express";
import connectMongoDb from "./configs/mongoDb.config.js";
import authRoute from "./routes/auth.route.js"
import blogRoute from "./routes/blog.route.js"
import userRouter from "./routes/user.route.js"
import uploadRouter from "./routes/upload.route.js"
import otpRouter from "./routes/otp.route.js"

import cookieParser from "cookie-parser";
import cors from "cors"


const PORT = process.env.PORT
const serverUrl = `http://localhost:${PORT}`
const app = express();
await connectMongoDb();
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"],
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser());

app.use("/api", authRoute)
app.use("/api", blogRoute)
app.use("/api", userRouter)
app.use("/api", uploadRouter)
app.use("/api", otpRouter)

app.listen(PORT, (error) =>
{
  if (!error) return console.log(serverUrl)
  console.log(error)
  process.exit(1)
})

