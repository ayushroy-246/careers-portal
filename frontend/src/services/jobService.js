import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
    timeout: 10000,
});

// Fetch jobs with search, filters, sorting and pagination
export const fetchJobs = async (params = {}) => {
    const response = await API.get("/jobs", { params });
    return response.data;
};

// Fetch an individual job
export const fetchJobById = async (id) => {
    const response = await API.get(`/jobs/${id}`);
    return response.data;
};