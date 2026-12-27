import { Link } from "react-router-dom";
import { BriefcaseBusiness, ArrowUpRight } from "lucide-react";

function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <Link to="/" className="brand">
                        <span className="brand-icon">
                            <BriefcaseBusiness size={20} />
                        </span>

                        <span>
                            <span className="brand-name">Cynbit</span>
                            <span className="brand-subtitle">CAREERS</span>
                        </span>
                    </Link>

                    <p>
                        Discover opportunities. Build your future.
                    </p>
                </div>

                <div className="footer-right">
                    <a
                        href="https://www.cynbit.in"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Visit Cynbit <ArrowUpRight size={14} />
                    </a>

                    <p>© {new Date().getFullYear()} Cynbit Careers</p>
                    <p className="footer-note">
    Independent project prototype. All job listings are sample data
    and do not represent actual or verified vacancies at Cynbit Technologies.
    Not connected to Cynbit's recruitment database.
</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;