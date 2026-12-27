import { Link } from "react-router-dom";
import {
    MapPin,
    Clock3,
    ArrowUpRight,
    CalendarDays,
} from "lucide-react";

function formatDate(date) {
    if (!date) return "Recently posted";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
        return "Recently posted";
    }

    return parsedDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

function JobCard({ job }) {
    return (
        <article className="job-card">
            <div className="job-card-top">
                <span className="category-tag">
                    {job.category}
                </span>

                <span className="job-date">
                    <CalendarDays size={13} />
                    {formatDate(job.postedAt)}
                </span>
            </div>

            <h3 className="job-title">{job.title}</h3>

            <p className="job-company">{job.company}</p>

            <p className="job-description">
                {job.description}
            </p>

            <div className="job-meta">
                <span>
                    <MapPin size={15} />
                    {job.location}
                </span>

                <span>
                    <Clock3 size={15} />
                    {job.employmentType}
                </span>
            </div>

            {job.skills?.length > 0 && (
                <div className="skills-list">
                    {job.skills.slice(0, 4).map((skill, index) => (
                        <span key={`${skill}-${index}`} className="skill-tag">
                            {skill}
                        </span>
                    ))}

                    {job.skills.length > 4 && (
                        <span className="skill-tag more-skills">
                            +{job.skills.length - 4}
                        </span>
                    )}
                </div>
            )}

            <div className="job-card-bottom">
                <span className="experience-label">
                    {job.experience || "Experience not specified"}
                </span>

                <Link to={`/jobs/${job._id}`} className="details-link">
                    View Details <ArrowUpRight size={16} />
                </Link>
            </div>
        </article>
    );
}

export default JobCard;