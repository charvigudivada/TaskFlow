# TaskFlow – MERN Task Management Application

## 1. Project Overview
TaskFlow is a simple task management web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).
It allows users to create, manage, organize, and track tasks through a clean and responsive interface. Tasks are stored in MongoDB, allowing them to remain available even after refreshing the application.

## 2. Features
- Create tasks with a title and priority.
- Select task priorities: Low, Medium, and High.
- Mark tasks as completed or pending.
- Filter tasks by All, Pending, and Completed.
- Delete tasks.
- Store task information in MongoDB.
- Validate task inputs.
- Handle API loading and error states.
- Maintain task data after refreshing the browser.

## 3. Technologies Used
| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| CSS | Application styling |
| JavaScript | Application logic |

## 4. Project Structure
```text
TaskFlow/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── public/
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
├── README.md
└── CODEZERO_DOCUMENTATION.md
```
Note:The `.env` file contains private database configuration and is excluded from the GitHub repository.

## 5. Application Architecture
The application follows a client-server architecture.
1. The user interacts with the React frontend.
2. The frontend sends HTTP requests to the Express backend.
3. The backend processes requests and communicates with MongoDB using Mongoose.
4. MongoDB stores and retrieves task information.
5. The backend returns JSON responses to the frontend.
6. React updates the interface based on the response.

## 6. API Endpoints
Base URL:`http://localhost:5000/api/tasks`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 7. Installation and Setup
### Prerequisites
- Node.js and npm
- MongoDB Atlas account or MongoDB instance
- Git
- Visual Studio Code

### Step 1: Clone the repository
```bash
git clone https://github.com/charvigudivada/TaskFlow.git
cd TaskFlow
```

### Step 2: Install frontend dependencies
Run this command from the project root directory:
```bash
npm install
```

### Step 3: Install backend dependencies
```bash
cd backend
npm install
```

### Step 4: Configure environment variables
Create a `.env` file in the project root directory.
Add the following:
```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```
Replace the MongoDB connection string with your own credentials. Do not upload this file to GitHub.

### Step 5: Start the backend
From the `backend` directory, run:
```bash
node server.js
```

The backend runs on:
`http://localhost:5000`

### Step 6: Start the frontend
Open another terminal in the project root directory:
```bash
npm run dev
```

Open the local URL provided by Vite, usually:
`http://localhost:5173`

## 8. Testing
The application was manually checked for the following core functionalities:
- Creating tasks.
- Validating empty task input.
- Selecting task priorities.
- Marking tasks as completed and pending.
- Filtering tasks by status.
- Deleting tasks.
- Checking task persistence after refreshing the browser.

A separate manual test plan also covers backend and database failure scenarios.

## 9. CodeZero AI IDE Usage
CodeZero AI IDE was used for three development-support activities:
1. Backend Security Review:Identified potential security, validation, CORS, and error-handling improvements.
2. Frontend Code Review:Reviewed API integration, React state management, accessibility, and user experience.
3. Manual Test Plan Generation:Generated test cases and expected results for application functionality and failure scenarios.

The suggestions were reviewed against the application. CodeZero was used for assistance and review without automatically modifying the source files.
For more details, see `CODEZERO_DOCUMENTATION.md`.

## 10. Limitations and Future Improvements
- Add user authentication and authorization.
- Restrict CORS to approved frontend origins.
- Improve request validation and error handling.
- Add automated backend and frontend tests.
- Improve accessibility and mobile responsiveness.
- Add task editing, deadlines, and search functionality.

## 11. Author
Developed as a MERN Stack Technical Assessment Project.