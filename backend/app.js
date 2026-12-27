
import express from "express";
import cors from "cors";

import jobRoutes from "./routes/job.routes.js";

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:5173"
].filter(Boolean);

// Middleware
app.use(cors({
    origin: (origin, callback) => {
        // Allow requests without an Origin header (e.g. health checks)
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    }
}));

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
