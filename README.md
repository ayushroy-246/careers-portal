# Cynbit Careers – Smart Job Discovery

A full-stack job discovery platform prototype built as part of an application for the Full Stack Developer Intern role at Cynbit Technologies.

Cynbit Careers provides a simple and responsive interface for exploring internship and full-time opportunities, searching job listings, applying filters, sorting results and viewing individual job details.

**Live Demo:** https://careers-portal-kappa.vercel.app/

**Backend API:** https://careers-portal-api-bwus.onrender.com/

**GitHub Repository:** https://github.com/ayushroy-246/careers-portal

---

## Screenshots

### Homepage
![Cynbit Careers Homepage](screenshots/homepage.png)

### Search and Filters
![Search and Filters](screenshots/search-filters.png)

### Job Details
![Job Details](screenshots/job-details.png)

### Mobile View
![Mobile View](screenshots/mobile-view.png)

---

## Features

- **Job Discovery:** Browse internship and full-time opportunities.
- **Keyword Search:** Search jobs by title, description and required skills.
- **Category Filtering:** Filter opportunities by job category.
- **Employment Type Filtering:** Explore internships, full-time, part-time and contract roles.
- **Location Filtering:** Find opportunities based on location.
- **Sorting:** Sort listings by newest, oldest, title A–Z and title Z–A.
- **Pagination:** Navigate through job listings efficiently.
- **Job Details:** View individual job descriptions, responsibilities, requirements and other relevant information.
- **Responsive Design:** Interface designed to work across desktop, tablet and mobile screens.
- **Error Handling:** Loading, error, empty-result and retry states.
- **Invalid Route Handling:** Appropriate handling of invalid job IDs and unavailable pages.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Vanilla CSS |
| Routing | React Router DOM |
| Icons | Lucide React |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

## Project Structure

```text
careers-portal/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── vercel.json
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── app.js
│   ├── index.js
│   ├── seed.js
│   ├── .env.example
│   └── package.json
│
├── screenshots/
│   ├── homepage.png
│   ├── search-filters.png
│   ├── job-details.png
│   └── mobile-view.png
│
├── .gitignore
└── README.md
```

---

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js and npm
- Git
- MongoDB Atlas account (or another accessible MongoDB instance)

### 1. Clone the Repository

```bash
git clone https://github.com/ayushroy-246/careers-portal
cd careers-portal
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory using `.env.example` as a reference.

Configure the following variables:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:5173
```

Replace `your_mongodb_connection_string` with your MongoDB connection string.

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

To populate the database with sample job listings, run the following command from the backend directory:

```bash
npm run seed
```

Run the seeding command when setting up the database for the first time.

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

The application should now be accessible locally.

---

## Environment Variables

### Backend

| Variable | Description |
|---|---|
| `PORT` | Port on which the backend server runs |
| `NODE_ENV` | Application environment |
| `MONGO_URI` | MongoDB connection string |
| `FRONTEND_URL` | Allowed production frontend origin for CORS |

### Frontend

| Variable | Description |
|---|---|
| `VITE_API_URL` | Base URL of the backend API |

For local development, use:

```env
VITE_API_URL=http://localhost:5000/api
```

For production, the frontend is configured to communicate with the deployed backend through its Vercel environment variable.

**Important:** Never commit actual `.env` files, database credentials or other sensitive information to GitHub.

---

## API Documentation

Base URL:

```text
https://careers-portal-api-bwus.onrender.com
```

### 1. Health Check

**GET /**

Checks whether the backend API is running.

Example response:

```json
{
  "success": true,
  "message": "Cynbit Careers API is running!"
}
```

### 2. Get All Jobs

**GET /api/jobs**

Retrieves job listings with optional search, filtering, sorting and pagination.

**Supported Query Parameters:**

| Parameter | Description |
|---|---|
| `search` | Searches job title, description and skills |
| `category` | Filters by job category |
| `employmentType` | Filters by employment type |
| `type` | Alternative parameter for employment type |
| `location` | Filters by location |
| `sort` | Controls the sorting order |
| `page` | Specifies the page number |
| `limit` | Specifies the number of results per page (maximum 50) |

**Supported Sorting Options:**

| Value | Description |
|---|---|
| `newest` | Newest jobs first (default) |
| `oldest` | Oldest jobs first |
| `title-asc` | Alphabetical order A–Z |
| `title-desc` | Reverse alphabetical order Z–A |

**Example Request:**

```text
GET /api/jobs?search=developer&employmentType=Internship&location=Remote&sort=newest&page=1&limit=10
```

**Example Response Structure:**

```json
{
  "success": true,
  "data": [
    {
      "_id": "job_id",
      "title": "Software Developer Intern",
      "company": "Cynbit Technologies",
      "category": "Technology",
      "employmentType": "Internship",
      "location": "Remote",
      "experience": "Not specified",
      "skills": ["React", "Node.js"],
      "description": "Sample job description",
      "responsibilities": [],
      "requirements": [],
      "sourceUrl": "",
      "applicationUrl": ""
    }
  ],
  "pagination": {
    "totalJobs": 20,
    "totalPages": 2,
    "currentPage": 1,
    "limit": 10,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

The example above illustrates the response structure; actual job records and pagination values depend on the database contents and query.

### 3. Get Job By ID

**GET /api/jobs/:id**

Retrieves the details of an individual job using its MongoDB ObjectId.

Example:

```text
GET /api/jobs/your_job_id
```

Possible responses:

- `200 OK` – Job retrieved successfully.
- `400 Bad Request` – Invalid job ID.
- `404 Not Found` – Job does not exist.
- `500 Internal Server Error` – Server-side error.

---

## Database Model

The application uses a Mongoose Job model with fields including:

- Title and company
- Category and employment type
- Location and experience
- Skills
- Job description
- Responsibilities and requirements
- Posting date
- Source URL and application URL
- Prototype-data indicator

MongoDB timestamps are enabled to maintain creation and update information.

---

## Deployment

The application is deployed using separate frontend and backend services.

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | https://careers-portal-kappa.vercel.app/ |
| Backend | Render | https://careers-portal-api-bwus.onrender.com/ |
| Database | MongoDB Atlas | Cloud-hosted database |

The frontend communicates with the backend through Axios using the `VITE_API_URL` environment variable.

The backend uses CORS configuration to allow requests from the deployed frontend and the local development environment.

Vercel is configured with SPA rewrites to support direct navigation and page refreshes on individual job detail routes.

---

## Testing

The following areas have been tested:

- Homepage loading and job listing retrieval.
- Keyword-based search.
- Category, employment type and location filters.
- Sorting and pagination.
- Individual job detail pages.
- Direct navigation to job detail URLs.
- Refreshing individual job pages.
- Handling of invalid job IDs.
- Custom 404 page for invalid routes.
- Loading, error and empty-result states.
- Responsive layout on smaller screens.
- Frontend production build.
- Frontend and backend deployment connectivity.

---

## Prototype Disclaimer

This is an independent project prototype developed for demonstration purposes.

All job listings currently displayed are sample data and do not represent actual or verified vacancies at Cynbit Technologies.

The application is not connected to Cynbit's actual recruitment database or recruitment process.

---

## Future Improvements

Potential enhancements include:

- User authentication and profile management.
- Job bookmarking and saved opportunities.
- Online application submission.
- Recruiter dashboard for job management.
- Advanced filtering and personalized job recommendations, using resume parsing and automatic skill matching.
- Integration with a verified job data source.

---

## Author

Developed as a full-stack development project for the Full Stack Developer Intern application at Cynbit Technologies.

**Project:** Cynbit Careers – Smart Job Discovery

**Frontend:** React.js and Vite

**Backend:** Node.js and Express.js

**Database:** MongoDB Atlas

---

*Built with a focus on practical full-stack development, clean architecture and user experience.*