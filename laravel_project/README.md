---

## Week 4 - Day 5: Full Stack Capstone – Portfolio CMS

### Overview

Developed a Portfolio CMS using Laravel. The application allows visitors to view portfolio projects and authenticated administrators to manage their projects.

### Features Implemented

- Public portfolio homepage.
- Public project listing.
- Admin authentication using Laravel authentication.
- Create, view, update and delete portfolio projects.
- Project ownership through user relationships.
- Input validation for project details.
- Responsive user interface.
- REST API for project management.
- Feature tests for project functionality.

### Technologies Used

- Laravel
- PHP
- SQLite / configured database
- MySQL-compatible Eloquent ORM
- HTML and CSS
- Laravel Sanctum
- RESTful APIs
- PHPUnit

### Database Design

Created a `projects` table with the following fields:

| Field       | Description               |
| ----------- | ------------------------- |
| id          | Project identifier        |
| user_id     | Associated user           |
| title       | Project title             |
| description | Project description       |
| technology  | Technologies used         |
| github_url  | GitHub repository URL     |
| live_url    | Live project URL          |
| timestamps  | Creation and update dates |

**Relationship:**

- A user has many projects.
- A project belongs to one user.
- Projects are automatically deleted when their associated user is deleted.

### Project API Endpoints

Base URL: `http://127.0.0.1:8000/api`

| Method | Endpoint              | Description           | Authentication |
| ------ | --------------------- | --------------------- | -------------- |
| GET    | `/projects`           | Retrieve all projects | Not required   |
| GET    | `/projects/{project}` | Retrieve one project  | Not required   |
| POST   | `/projects`           | Create a project      | Required       |
| PUT    | `/projects/{project}` | Update a project      | Required       |
| DELETE | `/projects/{project}` | Delete a project      | Required       |

Project API responses are formatted using `ProjectResource.php`.

Protected API operations use Laravel Sanctum.

### Testing

Created `ProjectTest.php` with five feature tests covering:

1. Public project listing.
2. Authenticated project creation.
3. Guest access restriction.
4. Project editing.
5. Project deletion.

**Test result:** 35 tests passed, including the existing application tests.

### User Interface

Implemented:

- Portfolio homepage with introductory section.
- Navigation bar.
- Project listing with project details.
- Project creation form.
- Project editing form.
- Responsive styling using CSS.

### Future Improvements

- Add project image uploads.
- Improve the admin dashboard.
- Add project search and filtering.
- Deploy the application to live hosting.
- Add further automated tests.

### Deployment Status

The application has been tested locally. Live deployment remains pending because hosting access and credentials have not been provided.
