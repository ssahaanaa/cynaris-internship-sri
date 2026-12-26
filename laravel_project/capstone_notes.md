# Portfolio CMS – Project Presentation

## 1. Introduction

My project is a Portfolio CMS built using Laravel. It allows an administrator to manage portfolio projects and visitors to explore the available projects.

## 2. Technologies Used

- Laravel and PHP
- MySQL
- HTML and CSS
- Laravel Sanctum
- REST API
- PHPUnit

## 3. Main Features

- Admin authentication and login.
- Add, view, edit and delete portfolio projects.
- Store project details such as title, description, technology and URLs.
- Associate projects with users.
- REST API with five project endpoints.
- Responsive and simple user interface.

## 4. Database

The project uses a `projects` table connected to the `users` table through a foreign key.

Each project belongs to a user, and a user can have multiple projects.

## 5. API Integration

The application provides five REST API operations:

1. GET – View all projects.
2. GET – View a single project.
3. POST – Create a project.
4. PUT – Update a project.
5. DELETE – Delete a project.

Protected operations use Laravel Sanctum authentication.

## 6. Testing

Feature tests are included to verify important application functionality. The application is also checked for validation and authentication behaviour.

## 7. Challenges and Learning

During development, I learned how to create Laravel models, migrations, controllers, relationships, routes and Blade views. I also gained practical experience with REST APIs, authentication and database integration.

## 8. Future Improvements

- Deploy the application to a live hosting platform.
- Add project image uploads.
- Improve the admin dashboard.
- Add search and filtering options.

## 9. Conclusion

This project helped me understand how to build a full-stack web application using Laravel, manage database relationships and develop REST APIs.
