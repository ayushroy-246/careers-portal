import { ChevronLeft, ChevronRight } from "lucide-react";

function Pagination({ currentPage, totalPages, onPageChange }) {
    if (totalPages <= 1) return null;

    const getPages = () => {
        const pages = [];

        for (let i = 1; i <= totalPages; i++) {
            if (
                i === 1 ||
                i === totalPages ||
                Math.abs(i - currentPage) <= 1
            ) {
                pages.push(i);
            } else if (
                pages[pages.length - 1] !== "..."
            ) {
                pages.push("...");
            }
        }

        return pages;
    };

    return (
        <div className="pagination">
            <button
                className="page-arrow"
                disabled={currentPage === 1}
                onClick={() => onPageChange(currentPage - 1)}
                aria-label="Previous page"
            >
                <ChevronLeft size={18} />
            </button>

            {getPages().map((page, index) =>
                page === "..." ? (
                    <span key={`dots-${index}`} className="page-dots">
                        ...
                    </span>
                ) : (
                    <button
                        key={page}
                        className={`page-number ${
                            currentPage === page ? "selected" : ""
                        }`}
                        onClick={() => onPageChange(page)}
                    >
                        {page}
                    </button>
                )
            )}

            <button
                className="page-arrow"
                disabled={currentPage === totalPages}
                onClick={() => onPageChange(currentPage + 1)}
                aria-label="Next page"
            >
                <ChevronRight size={18} />
            </button>
        </div>
    );
}

export default Pagination;