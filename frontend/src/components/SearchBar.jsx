import { Search } from "lucide-react";

function SearchBar({ value, onChange, onSearch }) {
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch();
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <Search size={21} className="search-icon" />

            <input
                type="text"
                placeholder="Job title, skills or keywords..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />

            <button type="submit" className="search-button">
                Search Jobs
            </button>
        </form>
    );
}

export default SearchBar;