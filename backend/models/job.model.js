import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        company: {
            type: String,
            required: true,
            default: "Cynbit Technologies",
            trim: true
        },

        category: {
            type: String,
            required: true,
            trim: true
        },

        employmentType: {
            type: String,
            required: true,
            enum: ["Internship", "Full-time", "Part-time", "Contract"]
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        experience: {
            type: String,
            default: "Not specified",
            trim: true
        },

        skills: {
            type: [String],
            default: []
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        responsibilities: {
            type: [String],
            default: []
        },

        requirements: {
            type: [String],
            default: []
        },

        postedAt: {
            type: Date,
            default: Date.now
        },

        sourceUrl: {
           type: String,
           trim: true,
           default: ""
        },

        applicationUrl: {
            type: String,
            trim: true,
            default: ""
        },

        isPrototypeData: {
          type: Boolean,
          default: true
        },
    },
    {
        timestamps: true
    }
);

// Index commonly searched fields
jobSchema.index({
    title: "text",
    description: "text",
    skills: "text"
});

const Job = mongoose.model("Job", jobSchema);

export default Job;
