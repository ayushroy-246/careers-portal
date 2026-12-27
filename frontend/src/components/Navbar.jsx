import { Link } from "react-router-dom";
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";

function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <Link to="/" className="brand">
                    <span className="brand-icon">
                        <BriefcaseBusiness size={21} />
                    </span>

                    <span>
                        <span className="brand-name">Cynbit</span>
                        <span className="brand-subtitle">CAREERS</span>
                    </span>
                </Link>

                <nav className="nav-links">
                    <Link to="/" className="nav-link active">
                        Find Jobs
                    </Link>

                    <a
                        href="https://www.cynbit.in"
                        target="_blank"
                        rel="noreferrer"
                        className="nav-link company-link"
                    >
                        About Cynbit <ArrowUpRight size={14} />
                    </a>
                </nav>

                <a href="#jobs" className="nav-cta">
                    Explore Opportunities
                </a>
            </div>
        </header>
    );
}

export default Navbar;