import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import { connectDb } from "./src/config/db.js";
import authRoutes from "./src/routes/authRoutes.js";
import taskRoutes from "./src/routes/taskRoutes.js";
import { errorHandler, notFound } from "./src/middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({ message: "Todo Manager API is running" });
});

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);

app.use(notFound);     // after all routes
app.use(errorHandler); // always last

const startServer = async () => {
  await connectDb();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();