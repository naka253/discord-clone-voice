import authRoutes from "./routes/auth";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Server Running");
});

app.listen(3001, () => {
  console.log("Server Started");
});