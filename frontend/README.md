# Employee Management System

A full-stack, comprehensive Employee Management application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). This system is designed to streamline employee data handling and provide secure role-based access for both Administrators and Employees.

## 🚀 Key Features

*   **Role-Based Access Control (RBAC):**
    *   **Admin Role:** Can view all employees, add entirely new personnel (creates both a user account and an employee profile automatically), edit employee details (including salary), and delete employee records entirely from the system.
    *   **Employee/User Role:** Has secure access to view only their own employment details, maintaining data privacy.
*   **Secure Authentication:** Employs JWT (JSON Web Tokens) for robust user session management, login, and registration. User passwords are encrypted in the database.
*   **Modern Frontend:** Built with React and Vite for a blazing fast, responsive, and dynamic user interface. Includes protected routing to ensure that unauthenticated users cannot access sensitive pages.
*   **Robust Backend API:** A RESTful Node.js + Express backend that interfaces smoothly with a MongoDB Atlas cluster, providing secure and efficient data manipulation and retrieval.

## 🛠️ Technology Stack

**Frontend:**
*   React.js
*   Vite
*   React Router DOM (for navigation)
*   Axios (for API communication)

**Backend:**
*   Node.js & Express.js
*   MongoDB & Mongoose (for database modeling)
*   JSON Web Tokens (JWT) for Authentication
*   Bcrypt.js (for password hashing)

## 📦 Getting Started

### Prerequisites
*   Node.js installed on your machine.
*   A running MongoDB instance (Local or Atlas).

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <your-repository-url>
    cd PRODIGY_FS_01
    ```

2.  **Setup the Backend:**
    *   Navigate to the `backend` directory: `cd backend`
    *   Install dependencies: `npm install`
    *   Create a `.env` file in the `backend` directory and add your environment variables:
        ```env
        PORT=5001
        MONGODB_URI=your_mongodb_connection_string
        JWT_SECRET=your_super_secret_key
        ```
    *   Start the backend server: `npm run dev` (or `node server.js`)

3.  **Setup the Frontend:**
    *   Open a new terminal and navigate to the `frontend` directory: `cd frontend`
    *   Install dependencies: `npm install`
    *   Start the development server: `npm run dev`

4.  **Access the Application:**
    *   Open your browser and navigate to the URL provided by Vite (typically `http://localhost:5173`).
