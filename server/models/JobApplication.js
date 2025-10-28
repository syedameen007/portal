// import mongoose from "mongoose";

// const JobApplicationSchema = new mongoose.Schema({
//     userId: { type: String, ref: 'User', required: true },
//     companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
//     jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
//     status: { type: String, default: 'Pending' },
//     date: { type: Number, required: true }
// })

// const JobApplication = mongoose.model('JobApplication', JobApplicationSchema)

// export default JobApplication
import mongoose from 'mongoose';

const JobApplicationSchema = new mongoose.Schema({
    // Reference to the user who applied
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },

    // Reference to the company offering the job
    companyId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Company', 
        required: true 
    },

    // Reference to the specific job posting
    jobId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Job', 
        required: true 
    },

    // Resume link (e.g., Cloudinary URL)
    resume: { 
        type: String, 
        required: true 
    },

    // Application status
    status: { 
        type: String, 
        enum: ['Pending', 'Reviewed', 'Rejected', 'Hired'], 
        default: 'Pending' 
    },

    // Optional meeting ID for interviews
    meetingId: { 
        type: String, 
        default: null 
    },

    // Application submission date
    date: { 
        type: Number, 
        required: true 
    }

}, { timestamps: true });

const JobApplication = mongoose.model('JobApplication', JobApplicationSchema);

export default JobApplication;
