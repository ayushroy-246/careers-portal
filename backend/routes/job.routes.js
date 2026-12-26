
import express from "express";

import {
    getJobs,
    getJobById
} from "../controllers/job.controller.js";

const router = express.Router();

// GET /api/jobs
router.get("/", getJobs);

// GET /api/jobs/:id
router.get("/:id", getJobById);

export default router;
