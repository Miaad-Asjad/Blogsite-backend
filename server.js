
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import session from "express-session";
import passport from "passport";
import cookieParser from "cookie-parser";


import connectDB from "./config/db.js";
import "./config/passport.js";

import categoryRoutes from "./routes/categoryRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import tokenRoutes from "./routes/tokenRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();

const app = express();


connectDB();

app.use(
  cors({
    origin: "https://blogsite-frontend-mauve.vercel.app",
    credentials: true,
  })
);


app.use(express.json());
app.use(cookieParser());




app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: false,
  })
);

app.use(passport.initialize());
app.use(passport.session());


app.use("/api/blogs", blogRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/auth", tokenRoutes);
app.use("/api/users", userRoutes);


app.get("/api/test", (_req, res) => {
  res.json({ message: "Backend + CORS working ✅" });
});


export default app;

