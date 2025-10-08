import express from "express";
import * as dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import taskRouter from "./routes/taskRoutes.js";


dotenv.config(); // Load environment variables

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to DB
connectDB();

// Routes
app.use("/api/user",userRouter);
app.use("/api/tasks/",taskRouter)

app.get("/",(req,res) =>{
  res.send("APL working")
})

// Start server
app.listen(port, () => console.log(`Server running on port: ${port}`));
