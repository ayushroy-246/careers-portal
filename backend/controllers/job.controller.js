
import mongoose from "mongoose";
import Job from "../models/job.model.js";

// Escape special regex characters in user input
const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// GET /api/jobs
// Fetch jobs with search, filters, sorting and pagination
export const getJobs = async (req, res) => {
    try {
        const {
            search = "",
            category,
            type,
            employmentType,
            location,
            sort = "newest",
            page = "1",
            limit = "10"
        } = req.query;

        // Validate pagination values
        const currentPage = Number(page);
        const pageSize = Number(limit);

        if (
            !Number.isInteger(currentPage) ||
            currentPage < 1 ||
            !Number.isInteger(pageSize) ||
            pageSize < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Page and limit must be positive integers."
            });
        }

        // Prevent excessively large responses
        if (pageSize > 50) {
            return res.status(400).json({
                success: false,
                message: "Maximum limit allowed is 50."
            });
        }

        const filter = {};

        // Search across title, description and skills
        if (search.trim()) {
            const searchRegex = new RegExp(
                escapeRegex(search.trim()),
                "i"
            );

            filter.$or = [
                { title: searchRegex },
                { description: searchRegex },
                { skills: searchRegex }
            ];
        }

        // Filter by category
        if (category) {
            filter.category = new RegExp(
                `^${escapeRegex(category.trim())}$`,
                "i"
            );
        }

        // Filter by employment type
        const selectedType = type || employmentType;

        if (selectedType) {
            filter.employmentType = new RegExp(
                `^${escapeRegex(selectedType.trim())}$`,
                "i"
            );
        }

        // Filter by location
        if (location) {
            filter.location = new RegExp(
                escapeRegex(location.trim()),
                "i"
            );
        }

        // Sorting options
        let sortOptions;

        switch (sort) {
            case "oldest":
                sortOptions = { postedAt: 1, _id: 1 };
                break;

            case "title-asc":
                sortOptions = { title: 1, _id: 1 };
                break;

            case "title-desc":
                sortOptions = { title: -1, _id: -1 };
                break;

            case "newest":
            default:
                sortOptions = { postedAt: -1, _id: -1 };
        }

        const skip = (currentPage - 1) * pageSize;

        // Fetch jobs and total count together
        const [jobs, totalJobs] = await Promise.all([
            Job.find(filter)
                .sort(sortOptions)
                .skip(skip)
                .limit(pageSize),

            Job.countDocuments(filter)
        ]);

        const totalPages = Math.ceil(totalJobs / pageSize);

        return res.status(200).json({
            success: true,
            data: jobs,
            pagination: {
                totalJobs,
                totalPages,
                currentPage,
                limit: pageSize,
                hasNextPage: currentPage < totalPages,
                hasPreviousPage: currentPage > 1
            }
        });

    } catch (error) {
        console.error("Get Jobs Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch jobs."
        });
    }
};


// GET /api/jobs/:id
// Fetch details of a single job
export const getJobById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID."
            });
        }

        const job = await Job.findById(id);

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        return res.status(200).json({
            success: true,
            data: job
        });

    } catch (error) {
        console.error("Get Job By ID Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch job details."
        });
    }
};
