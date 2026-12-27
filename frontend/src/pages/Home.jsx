import { useEffect, useState } from "react";
import { Search, BriefcaseBusiness, Sparkles } from "lucide-react";

import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import JobCard from "../components/JobCard";
import Pagination from "../components/Pagination";

import { fetchJobs } from "../services/jobService";

function Home() {
    const [jobs, setJobs] = useState([]);

    const [searchInput, setSearchInput] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [filters, setFilters] = useState({
        category: "",
        employmentType: "",
        location: "",
        sort: "newest",
    });

    const [page, setPage] = useState(1);

    const [pagination, setPagination] = useState({
        totalJobs: 0,
        totalPages: 0,
        currentPage: 1,
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [retryCount, setRetryCount] = useState(0);

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchInput.trim());
            setPage(1);
        }, 400);

        return () => clearTimeout(timer);
    }, [searchInput]);

    // Fetch jobs whenever search, filters or page changes
    useEffect(() => {
        let cancelled = false;

        const loadJobs = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await fetchJobs({
                    search: debouncedSearch,
                    category: filters.category,
                    employmentType: filters.employmentType,
                    location: filters.location,
                    sort: filters.sort,
                    page,
                    limit: 10,
                });

                if (cancelled) return;

                setJobs(response.data || []);
                setPagination(response.pagination);
            } catch (err) {
                if (cancelled) return;

                setJobs([]);
                setPagination({
                    totalJobs: 0,
                    totalPages: 0,
                    currentPage: 1,
                });

                setError(
                    err.response?.data?.message ||
                    "Unable to load jobs. Please try again."
                );
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        loadJobs();

        return () => {
            cancelled = true;
        };
    }, [debouncedSearch, filters, page, retryCount]);

    const handleFilterChange = (name, value) => {
        setFilters((previous) => ({
            ...previous,
            [name]: value,
        }));

        setPage(1);
    };

    const resetFilters = () => {
        setFilters({
            category: "",
            employmentType: "",
            location: "",
            sort: "newest",
        });

        setSearchInput("");
        setDebouncedSearch("");
        setPage(1);
    };

    return (
        <>
            <section className="hero">
                <div className="hero-decoration hero-decoration-one" />
                <div className="hero-decoration hero-decoration-two" />

                <div className="container hero-content">
                    <div className="hero-badge">
                        <Sparkles size={14} />
                        YOUR NEXT OPPORTUNITY STARTS HERE
                    </div>

                    <h1>
                        Find work that
                        <br />
                        <span>moves you forward.</span>
                    </h1>

                    <p>
                        Explore opportunities at Cynbit. Discover roles
                        that match your skills, interests and ambitions.
                    </p>

                    <SearchBar
                        value={searchInput}
                        onChange={setSearchInput}
                        onSearch={() => setPage(1)}
                    />

                    <div className="hero-note">
                        <BriefcaseBusiness size={15} />
                        Discover internships and full-time opportunities
                    </div>
                </div>
            </section>

            <main className="container jobs-section" id="jobs">
                <div className="section-heading">
                    <div>
                        <span className="section-eyebrow">
                            OPPORTUNITIES
                        </span>

                        <h2>Explore Open Positions</h2>

                        <p>
                            Find the right role and take the next step
                            in your career.
                        </p>
                    </div>

                    <div className="job-count">
                        <span className="count-dot" />
                        {pagination.totalJobs} opportunities
                    </div>
                </div>

                <FilterBar
                    category={filters.category}
                    employmentType={filters.employmentType}
                    location={filters.location}
                    sort={filters.sort}
                    onChange={handleFilterChange}
                    onReset={resetFilters}
                />

                {loading ? (
                    <div className="state-container">
                        <div className="loader" />
                        <h3>Finding opportunities...</h3>
                        <p>Fetching the latest available positions.</p>
                    </div>
                ) : error ? (
                    <div className="state-container error-state">
                        <div className="state-icon">
                            <Search size={25} />
                        </div>

                        <h3>Something went wrong</h3>
                        <p>{error}</p>

                        <button
                            className="primary-button"
                            onClick={() => setRetryCount((count) => count + 1)}
                        >
                            Try Again
                        </button>
                    </div>
                ) : jobs.length === 0 ? (
                    <div className="state-container">
                        <div className="state-icon">
                            <BriefcaseBusiness size={27} />
                        </div>

                        <h3>No opportunities found</h3>
                        <p>
                            Try changing your search keywords or filters.
                        </p>

                        <button
                            className="primary-button"
                            onClick={resetFilters}
                        >
                            Clear Search & Filters
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="results-info">
                            Showing{" "}
                            <strong>
                                {(page - 1) * 10 + 1}–
                                {Math.min(page * 10, pagination.totalJobs)}
                            </strong>{" "}
                            of <strong>{pagination.totalJobs}</strong> jobs
                        </div>

                        <div className="jobs-grid">
                            {jobs.map((job) => (
                                <JobCard key={job._id} job={job} />
                            ))}
                        </div>

                        <Pagination
                            currentPage={pagination.currentPage}
                            totalPages={pagination.totalPages}
                            onPageChange={setPage}
                        />
                    </>
                )}
            </main>
        </>
    );
}

export default Home;