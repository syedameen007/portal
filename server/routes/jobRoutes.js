// import express from 'express'
// import { getJobById, getJobs } from '../controllers/jobController.js';

// const router = express.Router()

// // Route to get all jobs data
// router.get('/', getJobs)

// // Route to get a single job by ID
// router.get('/:id', getJobById)


// export default router;
import express from "express";
import {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    applyToJob,
    getJobApplications,
    scheduleInterview, // New function
} from "../controllers/jobController.js";

import { upload } from "../config/multer.js";
import { authMiddleware, companyAuthMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// ===============================
// Job Routes
// ===============================

// Get all jobs
router.get("/", getJobs);

// Get a single job by ID
router.get("/:id", getJobById);

// (Optional) CRUD routes if implemented in controller
router.post("/", companyAuthMiddleware, createJob);
router.put("/:id", companyAuthMiddleware, updateJob);
router.delete("/:id", companyAuthMiddleware, deleteJob);

// ===============================
// Job Application Routes
// ===============================

// Apply to a job (with resume upload)
router.post(
    "/:id/apply",
    authMiddleware,
    upload.single("resume"),
    applyToJob
);

// Get all applications for a specific job
router.get(
    "/:id/applications",
    companyAuthMiddleware,
    getJobApplications
);

// ===============================
// Interview Scheduling Route
// ===============================

// Company schedules an interview for a specific application
router.post(
    "/applications/:id/schedule",
    companyAuthMiddleware,
    scheduleInterview
);

export default router;
