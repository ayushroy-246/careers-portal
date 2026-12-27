import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function NotFound() {
    return (
        <div className="state-container not-found">
            <h1>404</h1>
            <h3>Page not found</h3>
            <p>The page you're looking for doesn't exist.</p>

            <Link to="/" className="primary-button">
                <ArrowLeft size={16} />
                Back to Homepage
            </Link>
        </div>
    );
}

export default NotFound;