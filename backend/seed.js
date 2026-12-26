import "dotenv/config";

import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Job from "./models/job.model.js";

const jobs = [
    // INTERNSHIPS

    {
        title: "HR & Talent Acquisition Intern",
        category: "Business",
        employmentType: "Internship",
        description: "Help Cynbit build its core team through recruitment and talent acquisition.",
        sourceUrl: "https://www.cynbit.in/careers/hr-talent-acquisition-intern"
    },
    {
        title: "Business Development Intern",
        category: "Business",
        employmentType: "Internship",
        description: "Support sales activities, client outreach and business development.",
        sourceUrl: "https://www.cynbit.in/careers/business-development-intern"
    },
    {
        title: "Campus Ambassador / Campus Relations Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Build connections between Cynbit and university students.",
        sourceUrl: "https://www.cynbit.in/careers/campus-ambassador-campus-relations-intern"
    },
    {
        title: "Social Media & Brand Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Build and manage Cynbit's online community and brand identity.",
        sourceUrl: "https://www.cynbit.in/careers/social-media-brand-intern"
    },
    {
        title: "Content Marketing Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Create professional content communicating Cynbit's products and vision.",
        sourceUrl: "https://www.cynbit.in/careers/content-marketing-intern"
    },
    {
        title: "Growth Marketing Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Support marketing campaigns and user acquisition initiatives.",
        sourceUrl: "https://www.cynbit.in/careers/growth-marketing-intern"
    },
    {
        title: "Digital Marketing Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Drive brand presence through digital marketing activities.",
        sourceUrl: "https://www.cynbit.in/careers/digital-marketing-intern"
    },
    {
        title: "QA Testing Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Help ensure the quality and reliability of Cynbit's software products.",
        sourceUrl: "https://www.cynbit.in/careers/qa-testing-intern"
    },
    {
        title: "UI/UX Design Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Design intuitive interfaces and improve user experiences.",
        sourceUrl: "https://www.cynbit.in/careers/ui-ux-design-intern"
    },
    {
        title: "Backend Developer Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Contribute to backend development and software architecture.",
        sourceUrl: "https://www.cynbit.in/careers/backend-developer-intern"
    },
    {
        title: "AI/ML Engineer Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Work on AI-powered solutions and autonomous agents.",
        sourceUrl: "https://www.cynbit.in/careers/ai-ml-engineer-intern"
    },
    {
        title: "Full Stack Developer Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Build scalable web applications using modern technologies.",
        sourceUrl: "https://www.cynbit.in/careers/full-stack-developer-intern"
    },

    // FULL-TIME ROLES

    {
        title: "Business Development Executive",
        category: "Growth",
        employmentType: "Full-time",
        experience: "Sales / Client Acquisition",
        description: "Support business growth through sales and client acquisition.",
        sourceUrl: "https://www.cynbit.in/careers/business-development-executive"
    },
    {
        title: "Content Strategist",
        category: "Growth",
        employmentType: "Full-time",
        experience: "Content + SEO Strategy",
        description: "Develop content strategies and strengthen organic visibility.",
        sourceUrl: "https://www.cynbit.in/careers/content-strategist"
    },
    {
        title: "Growth Manager",
        category: "Growth",
        employmentType: "Full-time",
        experience: "Lead Generation / Growth Strategies",
        description: "Manage lead generation and business growth initiatives.",
        sourceUrl: "https://www.cynbit.in/careers/growth-manager"
    },
    {
        title: "Marketing Executive",
        category: "Growth",
        employmentType: "Full-time",
        experience: "1–2 Years",
        description: "Drive marketing activities and strengthen brand presence.",
        sourceUrl: "https://www.cynbit.in/careers/marketing-executive"
    },
    {
        title: "DevOps / Cloud Engineer",
        category: "Engineering",
        employmentType: "Full-time",
        experience: "AWS, Docker, Deployment Pipelines",
        description: "Manage cloud infrastructure and deployment pipelines.",
        sourceUrl: "https://www.cynbit.in/careers/devops-cloud-engineer"
    },
    {
        title: "Backend Developer",
        category: "Engineering",
        employmentType: "Full-time",
        experience: "1–3 Years",
        description: "Develop and maintain high-performance backend APIs.",
        sourceUrl: "https://www.cynbit.in/careers/backend-developer"
    },
    {
        title: "AI Engineer",
        category: "Engineering",
        employmentType: "Full-time",
        experience: "1–3 Years",
        description: "Develop AI-powered systems and autonomous agents.",
        sourceUrl: "https://www.cynbit.in/careers/ai-engineer"
    },
    {
        title: "Full Stack Developer",
        category: "Engineering",
        employmentType: "Full-time",
        experience: "1–3 Years",
        description: "Architect and develop scalable full-stack applications.",
        sourceUrl: "https://www.cynbit.in/careers/full-stack-developer"
    }
];

const seedJobs = async () => {
    try {
        await connectDB();

        const operations = jobs.map((job, index) => {
            return {
                updateOne: {
                    filter: { sourceUrl: job.sourceUrl },
                    update: {
                        $set: {
                            company: "Cynbit Technologies",
                            location: "Remote / Jaipur",
                            skills: [],
                            responsibilities: [],
                            requirements: [],
                            applicationUrl: "",
                            isPrototypeData: true,

                            // Synthetic dates for prototype sorting.
                            postedAt: new Date(
                                Date.UTC(2026, 11, index + 1)
                            ),

                            ...job
                        }
                    },
                    upsert: true
                }
            };
        });

        await Job.bulkWrite(operations);

        const totalJobs = await Job.countDocuments();

        console.log(`${jobs.length} prototype jobs processed.`);
        console.log(`Total jobs in database: ${totalJobs}`);

    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.connection.close();
        console.log("MongoDB connection closed.");
    }
};

seedJobs();
