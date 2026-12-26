
import express from "express";
import cors from "cors";

import jobRoutes from "./routes/job.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Cynbit Careers API is running!"
    });
});

// Job API routes
app.use("/api/jobs", jobRoutes);

export default app;
