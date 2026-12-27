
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
        skills: ["Communication", "Recruitment", "MS Excel", "Interpersonal Skills"],
        responsibilities: [
            "Assist in sourcing and screening candidates for open positions.",
            "Coordinate interview schedules and communicate with applicants.",
            "Maintain recruitment records and support onboarding activities."
        ],
        requirements: [
            "Currently pursuing a degree in HR, Business Administration or a related field.",
            "Good verbal and written communication skills.",
            "Interest in recruitment and talent management."
        ],
        sourceUrl: "https://www.cynbit.in/careers/hr-talent-acquisition-intern"
    },
    {
        title: "Business Development Intern",
        category: "Business",
        employmentType: "Internship",
        description: "Support sales activities, client outreach and business development.",
        skills: ["Communication", "Lead Generation", "Market Research", "Negotiation"],
        responsibilities: [
            "Research potential clients and identify business opportunities.",
            "Assist with lead generation and client outreach.",
            "Support the sales team in maintaining client relationships."
        ],
        requirements: [
            "Pursuing a degree in Business, Marketing or a related discipline.",
            "Strong communication and interpersonal skills.",
            "Willingness to learn about sales and business development."
        ],
        sourceUrl: "https://www.cynbit.in/careers/business-development-intern"
    },
    {
        title: "Campus Ambassador / Campus Relations Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Build connections between Cynbit and university students.",
        skills: ["Communication", "Networking", "Event Coordination", "Social Media"],
        responsibilities: [
            "Promote Cynbit initiatives and opportunities within campus communities.",
            "Build relationships with student groups and college societies.",
            "Coordinate campus outreach activities and promotional events."
        ],
        requirements: [
            "Currently enrolled in a college or university.",
            "Active participation in campus activities is preferred.",
            "Good networking and communication abilities."
        ],
        sourceUrl: "https://www.cynbit.in/careers/campus-ambassador-campus-relations-intern"
    },
    {
        title: "Social Media & Brand Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Build and manage Cynbit's online community and brand identity.",
        skills: ["Social Media", "Canva", "Content Creation", "Communication"],
        responsibilities: [
            "Assist in planning and publishing social media content.",
            "Monitor audience engagement and community interactions.",
            "Help maintain a consistent brand voice across platforms."
        ],
        requirements: [
            "Interest in social media and digital branding.",
            "Basic knowledge of major social media platforms.",
            "Creativity and good written communication skills."
        ],
        sourceUrl: "https://www.cynbit.in/careers/social-media-brand-intern"
    },
    {
        title: "Content Marketing Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Create professional content communicating Cynbit's products and vision.",
        skills: ["Content Writing", "Research", "SEO", "Editing"],
        responsibilities: [
            "Write blogs, articles and promotional content.",
            "Research relevant topics and industry trends.",
            "Assist in optimizing content for search engines."
        ],
        requirements: [
            "Good written English and storytelling skills.",
            "Interest in technology, marketing or content creation.",
            "Basic understanding of SEO is an advantage."
        ],
        sourceUrl: "https://www.cynbit.in/careers/content-marketing-intern"
    },
    {
        title: "Growth Marketing Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Support marketing campaigns and user acquisition initiatives.",
        skills: ["Digital Marketing", "Analytics", "Market Research", "SEO"],
        responsibilities: [
            "Assist in planning and executing growth campaigns.",
            "Research target audiences and potential acquisition channels.",
            "Track campaign performance and prepare basic reports."
        ],
        requirements: [
            "Interest in growth marketing and digital platforms.",
            "Analytical thinking and research skills.",
            "Basic familiarity with marketing tools is beneficial."
        ],
        sourceUrl: "https://www.cynbit.in/careers/growth-marketing-intern"
    },
    {
        title: "Digital Marketing Intern",
        category: "Marketing & Growth",
        employmentType: "Internship",
        description: "Drive brand presence through digital marketing activities.",
        skills: ["SEO", "Social Media Marketing", "Google Analytics", "Content Marketing"],
        responsibilities: [
            "Assist with SEO and digital marketing campaigns.",
            "Monitor website and social media performance.",
            "Research keywords, trends and online marketing opportunities."
        ],
        requirements: [
            "Basic understanding of digital marketing concepts.",
            "Interest in SEO and online advertising.",
            "Good communication and analytical skills."
        ],
        sourceUrl: "https://www.cynbit.in/careers/digital-marketing-intern"
    },
    {
        title: "QA Testing Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Help ensure the quality and reliability of Cynbit's software products.",
        skills: ["Manual Testing", "Test Cases", "Bug Reporting", "Basic SQL"],
        responsibilities: [
            "Test web applications and identify functional issues.",
            "Prepare and execute test cases for different features.",
            "Document bugs and collaborate with developers to resolve them."
        ],
        requirements: [
            "Pursuing a degree in Computer Science or a related field.",
            "Understanding of basic software development concepts.",
            "Attention to detail and problem-solving ability."
        ],
        sourceUrl: "https://www.cynbit.in/careers/qa-testing-intern"
    },
    {
        title: "UI/UX Design Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Design intuitive interfaces and improve user experiences.",
        skills: ["Figma", "Wireframing", "Prototyping", "UI Design"],
        responsibilities: [
            "Create wireframes and interface designs for web applications.",
            "Develop prototypes and explore user-friendly design solutions.",
            "Collaborate with developers to improve product usability."
        ],
        requirements: [
            "Interest in UI/UX and digital product design.",
            "Basic familiarity with Figma or similar design tools.",
            "A portfolio or sample design work is an advantage."
        ],
        sourceUrl: "https://www.cynbit.in/careers/ui-ux-design-intern"
    },
    {
        title: "Backend Developer Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Contribute to backend development and software architecture.",
        skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JavaScript"],
        responsibilities: [
            "Develop and maintain backend services and REST APIs.",
            "Work with databases to manage and retrieve application data.",
            "Collaborate with frontend developers to integrate application features."
        ],
        requirements: [
            "Pursuing Computer Science or a related degree.",
            "Basic knowledge of JavaScript and backend development.",
            "Understanding of databases and HTTP APIs."
        ],
        sourceUrl: "https://www.cynbit.in/careers/backend-developer-intern"
    },
    {
        title: "AI/ML Engineer Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Work on AI-powered solutions and autonomous agents.",
        skills: ["Python", "Machine Learning", "Data Analysis", "NumPy", "Pandas"],
        responsibilities: [
            "Assist in developing and experimenting with machine learning models.",
            "Prepare datasets and perform exploratory data analysis.",
            "Evaluate model performance and document experimental results."
        ],
        requirements: [
            "Pursuing a degree in Computer Science, AI or a related field.",
            "Basic programming knowledge in Python.",
            "Understanding of fundamental machine learning concepts."
        ],
        sourceUrl: "https://www.cynbit.in/careers/ai-ml-engineer-intern"
    },
    {
        title: "Full Stack Developer Intern",
        category: "Technology",
        employmentType: "Internship",
        description: "Build scalable web applications using modern technologies.",
        skills: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript"],
        responsibilities: [
            "Develop responsive frontend components using React.",
            "Build backend APIs and integrate them with the frontend.",
            "Work with databases, debug issues and improve application functionality."
        ],
        requirements: [
            "Pursuing Computer Science or a related degree.",
            "Basic understanding of HTML, CSS and JavaScript.",
            "Familiarity with React, Node.js or databases is beneficial."
        ],
        sourceUrl: "https://www.cynbit.in/careers/full-stack-developer-intern"
    },

    // FULL-TIME ROLES

    {
        title: "Business Development Executive",
        category: "Growth",
        employmentType: "Full-time",
        experience: "Sales / Client Acquisition",
        description: "Support business growth through sales and client acquisition.",
        skills: ["Sales", "Lead Generation", "Negotiation", "CRM"],
        responsibilities: [
            "Identify prospective clients and generate qualified leads.",
            "Manage client communication and business development activities.",
            "Work towards sales targets and maintain client relationships."
        ],
        requirements: [
            "Experience or knowledge in sales and business development.",
            "Strong negotiation and communication skills.",
            "Ability to understand client needs and business objectives."
        ],
        sourceUrl: "https://www.cynbit.in/careers/business-development-executive"
    },
    {
        title: "Content Strategist",
        category: "Growth",
        employmentType: "Full-time",
        experience: "Content + SEO Strategy",
        description: "Develop content strategies and strengthen organic visibility.",
        skills: ["Content Strategy", "SEO", "Keyword Research", "Analytics"],
        responsibilities: [
            "Develop content plans aligned with business goals.",
            "Conduct keyword research and optimize content for search engines.",
            "Analyze content performance and identify improvement opportunities."
        ],
        requirements: [
            "Experience in content creation or content strategy.",
            "Strong writing, editing and research skills.",
            "Understanding of SEO and content analytics."
        ],
        sourceUrl: "https://www.cynbit.in/careers/content-strategist"
    },
    {
        title: "Growth Manager",
        category: "Growth",
        employmentType: "Full-time",
        experience: "Lead Generation / Growth Strategies",
        description: "Manage lead generation and business growth initiatives.",
        skills: ["Growth Marketing", "Analytics", "Lead Generation", "Strategy"],
        responsibilities: [
            "Plan and execute strategies to drive business growth.",
            "Identify opportunities to improve customer acquisition and retention.",
            "Monitor growth metrics and coordinate cross-functional initiatives."
        ],
        requirements: [
            "Experience in growth, marketing or business development.",
            "Strong analytical and strategic thinking abilities.",
            "Ability to manage campaigns and evaluate performance."
        ],
        sourceUrl: "https://www.cynbit.in/careers/growth-manager"
    },
    {
        title: "Marketing Executive",
        category: "Growth",
        employmentType: "Full-time",
        experience: "1–2 Years",
        description: "Drive marketing activities and strengthen brand presence.",
        skills: ["Digital Marketing", "Social Media", "SEO", "Campaign Management"],
        responsibilities: [
            "Plan and execute marketing campaigns across digital channels.",
            "Coordinate promotional activities and brand communication.",
            "Track campaign results and prepare performance reports."
        ],
        requirements: [
            "Relevant experience in marketing or digital communications.",
            "Knowledge of social media and digital marketing platforms.",
            "Good communication and organizational skills."
        ],
        sourceUrl: "https://www.cynbit.in/careers/marketing-executive"
    },
    {
        title: "DevOps / Cloud Engineer",
        category: "Engineering",
        employmentType: "Full-time",
        experience: "AWS, Docker, Deployment Pipelines",
        description: "Manage cloud infrastructure and deployment pipelines.",
        skills: ["AWS", "Docker", "CI/CD", "Linux", "Kubernetes"],
        responsibilities: [
            "Maintain cloud infrastructure and deployment environments.",
            "Build and manage CI/CD pipelines for application releases.",
            "Monitor system reliability, performance and infrastructure security."
        ],
        requirements: [
            "Experience with cloud platforms and Linux environments.",
            "Understanding of Docker and CI/CD practices.",
            "Knowledge of infrastructure automation and monitoring."
        ],
        sourceUrl: "https://www.cynbit.in/careers/devops-cloud-engineer"
    },
    {
        title: "Backend Developer",
        category: "Engineering",
        employmentType: "Full-time",
        experience: "1–3 Years",
        description: "Develop and maintain high-performance backend APIs.",
        skills: ["Node.js", "Express.js", "MongoDB", "REST APIs", "SQL"],
        responsibilities: [
            "Design and develop scalable backend services and APIs.",
            "Optimize database queries and application performance.",
            "Collaborate with frontend and other engineering teams."
        ],
        requirements: [
            "Experience in backend application development.",
            "Good understanding of databases and API design.",
            "Knowledge of debugging, testing and software development practices."
        ],
        sourceUrl: "https://www.cynbit.in/careers/backend-developer"
    },
    {
        title: "AI Engineer",
        category: "Engineering",
        employmentType: "Full-time",
        experience: "1–3 Years",
        description: "Develop AI-powered systems and autonomous agents.",
        skills: ["Python", "Machine Learning", "Deep Learning", "APIs", "LLMs"],
        responsibilities: [
            "Develop and integrate AI-powered application features.",
            "Experiment with machine learning models and AI frameworks.",
            "Evaluate system performance and improve model reliability."
        ],
        requirements: [
            "Experience with Python and AI or machine learning development.",
            "Understanding of machine learning and deep learning concepts.",
            "Problem-solving skills and familiarity with relevant AI tools."
        ],
        sourceUrl: "https://www.cynbit.in/careers/ai-engineer"
    },
    {
        title: "Full Stack Developer",
        category: "Engineering",
        employmentType: "Full-time",
        experience: "1–3 Years",
        description: "Architect and develop scalable full-stack applications.",
        skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
        responsibilities: [
            "Design and develop frontend and backend application features.",
            "Build API integrations and manage database operations.",
            "Write maintainable code, debug issues and optimize performance."
        ],
        requirements: [
            "Experience developing full-stack web applications.",
            "Strong knowledge of JavaScript and modern web technologies.",
            "Understanding of databases, API development and version control."
        ],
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
