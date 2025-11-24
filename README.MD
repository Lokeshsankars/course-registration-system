# Course Registration System
A full‑stack course management platform with a Spring Boot backend, React (Vite) frontend and MySQL database. Features include authentication, role‑based authorization, an admin dashboard, and REST APIs for course and user management.

## Key features
- Student
    - Browse courses
    - Enroll in courses with client/server validation
    - Responsive UI
- Admin
    - Secure admin authentication (Spring Security)
    - Create, update, delete courses
    - Manage users and enrollments
- Security & reliability
    - Basic auth + role-based authorization
    - Global CORS configuration
    - Backend validation and error handling

## Tech stack
- Backend: Java 21, Spring Boot, Spring Security, Spring Data JPA (Hibernate), MySQL, Maven  
- Frontend: React (Vite), Material UI, Axios, React Router, JavaScript (ES6)

## Project structure
Backend (src/main/java/com/example/Course/Registration/System)
src/main/java/com/example/Course/Registration/System
│── configuration
│   ├── CorsConfig.java
│   ├── SecurityConfiguration.java
│
│── controller
│   ├── AdminController.java
│   ├── CourseController.java
│
│── model
│   ├── Course.java
│   ├── CourseRegistry.java
│   ├── UserPrincipal.java
│   ├── Users.java
│
│── repository
│   ├── CourseRepo.java
│   ├── CourseRegistryRepo.java
│   ├── UserDetailsRepo.java
│
│── service
│   ├── CourseService.java
│   ├── UserService.java
│   ├── CourseRegistryService.java
│   ├── MyUserDetailsService.java
|
│── CourseRegistrationSystemApplication.java

Frontend (frontend/src)
src/
│── api/
│── components/
│── contexts/
│── pages/
│── App.jsx
│── main.jsx

## Prerequisites
- Java 21
- Maven
- Node.js + npm
- Reactjs
- MySQL

## Quickstart

1. Clone the repo
```bash
git clone https://github.com/<your-username>/course-registration-system.git
cd course-registration-system
```

2. Backend — configure database
- Create database:
```sql
CREATE DATABASE course_reg_sys;
```
- Update `src/main/resources/application.properties`:
```
spring.datasource.url=jdbc:mysql://localhost:3306/course_reg_sys
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
```

3. Run backend
```bash
mvn spring-boot:run
```
Backend default: http://localhost:8080

4. Frontend
```bash
cd frontend
npm install
```
- Create `.env` in `frontend/`:
```
VITE_API_BASE_URL=http://localhost:8080
```
- Start frontend:
```bash
npm run dev
```
Frontend default: http://localhost:5173

## API endpoints (overview)
Public
- GET  /home — health check
- GET  /courses — list all courses
- POST /courses/register — enroll student

Admin (require ADMIN role)
- GET    /admin/users — list users
- POST   /admin/add-user — add user
- POST   /admin/add-courses-trainer — add course
- PUT    /admin/update-course/{id} — update course
- DELETE /admin/delete-course/{id} — delete course
- GET    /admin/course-enrolled — view enrolled students
- DELETE /admin/delete-student/{id} — remove enrollment

## Notes & tips
- Use role seeded users or register then assign ADMIN role via the database for initial admin access.
- Configure CORS, JWT/Basic settings in `SecurityConfiguration.java` as needed for production.
- Keep database credentials out of source control (use environment variables or a secret manager).

## Contributing
- Fork, create a feature branch, open a PR with a clear description and tests where applicable.

## License
- Add a LICENSE file as appropriate for your project.

<!-- End of README -->
