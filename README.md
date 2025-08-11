🌍 Climate Change API — Node.js + MySQL

📌 Overview
Climate change is a critical global challenge, and data-driven solutions are essential for tracking its impacts.
This project provides a Node.js + Express API connected to a MySQL database to serve climate-related datasets securely.

Originally containing hardcoded credentials, it has been refactored to use `.env` environment variables so it’s safe for public repositories like GitHub.

The system supports:
- REST API endpoints for retrieving climate and location datasets
- Easy deployment with environment-based configuration
- Secure credential management via `.env`

🚀 Features
- REST API for climate and location data
- MySQL integration
- Environment variable configuration (no hardcoded credentials)
- CORS enabled for cross-origin requests
- Easy local or cloud deployment

📂 Project Structure
climate/
│── climate/
│   │── server.js        # Main Express server
│   │── package.json     # Node.js dependencies
│   │── .env             # Environment variables (ignored in Git)
│   │── .env.example     # Template for environment variables
│   │── README.md        # Documentation
│   └── node_modules/    # Dependencies (ignored in Git)
│
│── .gitignore           # Git ignore rules

⚙️ Tech Stack
- Backend: Node.js, Express
- Database: MySQL
- Environment Management: dotenv
- Other Tools: CORS, npm

🛠 Installation
1️⃣ Clone the repository
git clone https://github.com/your-username/climate-api.git
cd climate-api

2️⃣ Install dependencies
npm install

3️⃣ Configure environment variables
- Create a `.env` file based on `.env.example`:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=climatechange
PORT=3062

4️⃣ Run the server
node server.js
Server runs at: http://localhost:3062

▶️ Usage
| Method | Endpoint        | Params          | Description         |
|--------|----------------|-----------------|---------------------|
| GET    | `/locations`   | `id` (optional) | Fetch location data |
| GET    | `/climatedata` | `id` (optional) | Fetch climate data  |

Example:
curl http://localhost:3062/locations

📊 API Details
- Security: All database credentials are stored in `.env`, not in code.
- Port Configuration: Default is `3062`, but can be changed via `.env`.
- Response Format: JSON

📈 Potential Improvements
- Add authentication (JWT) for protected endpoints
- Implement pagination for large datasets
- Add caching (Redis) for faster responses

📌 Applications
- Academic research datasets
- Climate monitoring dashboards
- Government & NGO climate analysis tools
- Environmental impact studies

