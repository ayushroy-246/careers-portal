import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    ArrowLeft,
    MapPin,
    Clock3,
    CalendarDays,
    BriefcaseBusiness,
    ExternalLink,
    Building2,
} from "lucide-react";

import { fetchJobById } from "../services/jobService";

function formatDate(date) {
    if (!date) return "Recently posted";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Recently posted";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function JobDetails() {
    const { id } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        const loadJob = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await fetchJobById(id);

                if (!cancelled) {
                    setJob(response.data);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load job details."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        loadJob();

        return () => {
            cancelled = true;
        };
    }, [id]);

    if (loading) {
        return (
            <div className="state-container details-loading">
                <div className="loader" />
                <h3>Loading job details...</h3>
            </div>
        );
    }

    if (error || !job) {
        return (
            <div className="state-container details-loading">
                <h3>Job not found</h3>
                <p>{error || "This opportunity may no longer exist."}</p>
                <Link to="/" className="primary-button">
                    Back to Jobs
                </Link>
            </div>
        );
    }

    return (
        <main className="container details-section">
            <Link to="/" className="back-link">
                <ArrowLeft size={17} />
                Back to all opportunities
            </Link>

            <div className="details-layout">
                <article className="details-main">
                    <div className="details-header">
                        <span className="category-tag">
                            {job.category}
                        </span>

                        <h1>{job.title}</h1>

                        <div className="details-company">
                            <Building2 size={18} />
                            {job.company}
                        </div>

                        <div className="details-meta">
                            <span>
                                <MapPin size={16} />
                                {job.location}
                            </span>

                            <span>
                                <Clock3 size={16} />
                                {job.employmentType}
                            </span>

                            <span>
                                <CalendarDays size={16} />
                                Posted {formatDate(job.postedAt)}
                            </span>
                        </div>
                    </div>

                    <section className="details-block">
                        <h2>About the Role</h2>
                        <p className="details-description">
                            {job.description}
                        </p>
                    </section>

                    {job.responsibilities?.length > 0 && (
                        <section className="details-block">
                            <h2>Key Responsibilities</h2>

                            <ul className="details-list">
                                {job.responsibilities.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {job.requirements?.length > 0 && (
                        <section className="details-block">
                            <h2>Requirements</h2>

                            <ul className="details-list">
                                {job.requirements.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {job.skills?.length > 0 && (
                        <section className="details-block">
                            <h2>Skills & Technologies</h2>

                            <div className="skills-list details-skills">
                                {job.skills.map((skill, index) => (
                                    <span key={index} className="skill-tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </article>

                <aside className="details-sidebar">
                    <div className="apply-card">
                        <span className="apply-card-icon">
                            <BriefcaseBusiness size={22} />
                        </span>

                        <h3>Interested in this role?</h3>

                        <p>
                            Explore the opportunity and take the next
                            step in your career.
                        </p>

                        <div className="apply-info">
                            <span>Employment Type</span>
                            <strong>{job.employmentType}</strong>
                        </div>

                        <div className="apply-info">
                            <span>Experience</span>
                            <strong>
                                {job.experience || "Not specified"}
                            </strong>
                        </div>

                        {job.applicationUrl ? (
                            <a
                                href={job.applicationUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="apply-button"
                            >
                                Explore Application
                                <ExternalLink size={16} />
                            </a>
                        ) : (
                            <div className="application-note">
                                Application information is not available
                                for this prototype listing.
                            </div>
                        )}

                        {job.sourceUrl && (
                            <a
                                href={job.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="source-link"
                            >
                                View Original Source
                                <ExternalLink size={14} />
                            </a>
                        )}
                    </div>
                </aside>
            </div>
        </main>
    );
}

export default JobDetails;