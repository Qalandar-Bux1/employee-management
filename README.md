# Employee Management System

Employee Management System is a full-stack CRUD application for managing employee records with a Spring Boot API and a React frontend. The project is organized as a split backend/frontend repository and is ready for local development with MySQL.

## Tech Stack

- React
- Spring Boot
- MySQL
- JPA
- Hibernate
- Axios

## Project Structure

```text
.
├── ems-backend/
│   └── ems-backend/
│       ├── pom.xml
│       └── src/main/java/com/qalandar/employee/
└── ems-fullstack/
    ├── package.json
    └── src/
```

## Backend Setup

1. Create a MySQL database for the app.
2. Set the required environment variables:

```bash
DB_URL=jdbc:mysql://localhost:3306/employee
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

3. Copy [ems-backend/ems-backend/src/main/resources/application-example.properties](ems-backend/ems-backend/src/main/resources/application-example.properties) to `application.properties` or export the variables in your shell.
4. Run the backend from [ems-backend/ems-backend](ems-backend/ems-backend).

## Frontend Setup

1. Install dependencies from [ems-fullstack](ems-fullstack).
2. Create a `.env` file from [ems-fullstack/.env.example](ems-fullstack/.env.example).
3. Set `VITE_API_URL` to your backend API base URL.
4. Start the frontend development server.

## API Endpoints

| Method | URL | Description |
| --- | --- | --- |
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/{id}` | Get a single employee by ID |
| GET | `/api/employees/email/{email}` | Get a single employee by email |
| POST | `/api/employees` | Create a new employee |
| PUT | `/api/employees/{id}` | Update an existing employee |
| DELETE | `/api/employees/{id}` | Delete an employee |

## Screenshots

![Employee list view](screenshots/imag1.png)
![Employee form view](screenshots/imag2.jpg)
![Application overview](screenshots/image3.jpg)

## Footer

Built by Qalandar Bux · [GitHub](https://github.com/Qalandar-Bux1) · [LinkedIn](https://linkedin.com/in/qalandar-bux1)
