// import Job from "../models/Job.js"



// // Get All Jobs
// export const getJobs = async (req, res) => {
//     try {

//         const jobs = await Job.find({ visible: true })
//             .populate({ path: 'companyId', select: '-password' })

//         res.json({ success: true, jobs })

//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }

// // Get Single Job Using JobID
// export const getJobById = async (req, res) => {
//     try {

//         const { id } = req.params

//         const job = await Job.findById(id)
//             .populate({
//                 path: 'companyId',
//                 select: '-password'
//             })

//         if (!job) {
//             return res.json({
//                 success: false,
//                 message: 'Job not found'
//             })
//         }

//         res.json({
//             success: true,
//             job
//         })

//     } catch (error) {
//         res.json({ success: false, message: error.message })
//     }
// }
import Job from "../models/Job.js";
import JobApplication from "../models/JobApplication.js";
import { v2 as cloudinary } from "cloudinary";
import { nanoid } from "nanoid"; // For generating unique meeting IDs

// ===============================
// Get All Jobs
// ===============================
export const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ visible: true })
            .populate({ path: "companyId", select: "-password" });

        res.json({ success: true, jobs });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// ===============================
// Get Single Job by ID
// ===============================
export const getJobById = async (req, res) => {
    try {
        const { id } = req.params;

        const job = await Job.findById(id)
            .populate({ path: "companyId", select: "-password" });

        if (!job) {
            return res.json({
                success: false,
                message: "Job not found",
            });
        }

        res.json({ success: true, job });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

// ===============================
// Schedule Interview (New Function)
// ===============================
export const scheduleInterview = async (req, res) => {
    try {
        const { id } = req.params; // Job Application ID

        const application = await JobApplication.findById(id);

        if (!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        // Generate a new unique meeting ID if one doesn't already exist
        if (!application.meetingId) {
            application.meetingId = nanoid(12); // 12-character unique ID
            await application.save();
        }

        res.status(200).json({
            message: "Interview scheduled successfully",
            meetingId: application.meetingId,
        });

    } catch (error) {
        console.error("Error scheduling interview:", error);
        res.status(500).json({ message: "Server error" });
    }
};
