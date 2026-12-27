import { SlidersHorizontal, X } from "lucide-react";

function FilterBar({
    category,
    employmentType,
    location,
    sort,
    onChange,
    onReset,
}) {
    const hasFilters =
        category || employmentType || location || sort !== "newest";

    return (
        <div className="filter-section">
            <div className="filter-heading">
                <span>
                    <SlidersHorizontal size={17} />
                    Filters
                </span>

                {hasFilters && (
                    <button className="reset-button" onClick={onReset}>
                        <X size={14} /> Clear all
                    </button>
                )}
            </div>

            <div className="filter-controls">
                <select
                    value={category}
                    onChange={(e) => onChange("category", e.target.value)}
                    aria-label="Filter by category"
                >
                    <option value="">All Categories</option>
                    <option value="Technology">Technology</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Business">Business</option>
                    <option value="Growth">Growth</option>
                    <option value="Marketing & Growth">
                        Marketing & Growth
                    </option>
                </select>

                <select
                    value={employmentType}
                    onChange={(e) =>
                        onChange("employmentType", e.target.value)
                    }
                    aria-label="Filter by employment type"
                >
                    <option value="">All Employment Types</option>
                    <option value="Internship">Internship</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                </select>

                <select
                    value={location}
                    onChange={(e) => onChange("location", e.target.value)}
                    aria-label="Filter by location"
                >
                    <option value="">All Locations</option>
                    <option value="Remote">Remote</option>
                    <option value="Jaipur">Jaipur</option>
                </select>

                <select
                    value={sort}
                    onChange={(e) => onChange("sort", e.target.value)}
                    aria-label="Sort jobs"
                >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="title-asc">Title: A to Z</option>
                    <option value="title-desc">Title: Z to A</option>
                </select>
            </div>
        </div>
    );
}

export default FilterBar;