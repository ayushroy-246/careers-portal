import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import JobDetails from "./pages/JobDetails";
import NotFound from "./pages/NotFound";

function App() {
    return (
        <BrowserRouter>
            <div className="app">
                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/jobs/:id" element={<JobDetails />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>

                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;