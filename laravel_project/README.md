# Laravel Internship Project

## Week 3 - Day 4: Database Integration

### Database Migrations

Created two database migrations:

- Posts table
- Comments table

The Comments table contains a foreign key `post_id` referencing the Posts table. Associated comments are automatically deleted when a post is deleted.

### Eloquent Relationships

- Post model uses `hasMany()` to retrieve multiple comments.
- Comment model uses `belongsTo()` to retrieve its associated post.

### Database Seeding

Used Laravel Factories and Seeders to generate sample data.

- 20 fake posts
- 40 fake comments
- 2 comments per post

### Eloquent Query Examples

**1. Filtering with where():**

```php
Post::where('title', 'like', '%Laravel%')->get();
```

**2. Sorting with orderBy():**

```php
Post::orderBy('created_at', 'desc')->get();
```

**3. Eager loading with with():**

```php
Post::with('comments')->get();
```

**4. Combining queries:**

```php
Post::with('comments')
    ->where('title', 'like', '%Laravel%')
    ->orderBy('created_at', 'desc')
    ->get();
```

### Technologies Used

- Laravel
- PHP
- SQLite
- Eloquent ORM
- Laravel Factories and Seeders

---

## Week 4 - Day 1: Authentication

### Features Implemented

- Installed and configured Laravel Breeze.
- Implemented user registration, login and logout.
- Added a custom phone number field during registration.
- Implemented Remember Me functionality.
- Enabled email verification using `EmailVerificationRequest`.
- Implemented password reset functionality.
- Protected Student, Blog and Profile routes using authentication middleware.

### Technologies Used

- Laravel Breeze
- Laravel Authentication
- Email Verification
- Middleware

---

## Week 4 - Day 2: API Integration

### Overview

Implemented RESTful APIs using Laravel and consumed them through a frontend using JavaScript Fetch API.

### API Endpoints

Base URL: `http://127.0.0.1:8000/api`

| Method | Endpoint        | Description            | Authentication |
| ------ | --------------- | ---------------------- | -------------- |
| GET    | `/posts`        | Retrieve all posts     | Not required   |
| GET    | `/posts/{post}` | Retrieve a single post | Not required   |
| POST   | `/posts`        | Create a post          | Required       |
| PUT    | `/posts/{post}` | Update a post          | Required       |
| DELETE | `/posts/{post}` | Delete a post          | Required       |

### Authentication Endpoints

| Method | Endpoint  | Description                              |
| ------ | --------- | ---------------------------------------- |
| POST   | `/login`  | Authenticate user and generate API token |
| POST   | `/logout` | Revoke current API token                 |

### API Resource

Created `PostResource.php` to format post data into JSON responses.

Post response fields:

```json
{
    "id": 1,
    "title": "Learning Laravel",
    "body": "Introduction to Laravel REST APIs",
    "created_at": "2026-12-23T10:00:00.000000Z",
    "updated_at": "2026-12-23T10:00:00.000000Z"
}
```

### API Request Examples

**1. Create a Post**

POST `/api/posts`

```json
{
    "title": "Learning Laravel API",
    "body": "Building RESTful APIs with Laravel."
}
```

**2. Update a Post**

PUT `/api/posts/1`

```json
{
    "title": "Updated Laravel API",
    "body": "Updated post content."
}
```

**3. Login**

POST `/api/login`

```json
{
    "email": "user@example.com",
    "password": "your-password"
}
```

The login response returns an API token.

### Sanctum Authentication

Implemented Laravel Sanctum for API token authentication.

Protected endpoints require a Bearer token in the request header:

```http
Authorization: Bearer YOUR_API_TOKEN
Accept: application/json
```

The logout endpoint revokes the current access token.

### HTTP Status Codes

| Status Code | Meaning                       |
| ----------- | ----------------------------- |
| 200         | Request successful            |
| 201         | Resource created successfully |
| 401         | Unauthenticated               |
| 404         | Resource not found            |
| 422         | Validation error              |

### Frontend Integration

Created `api-demo.blade.php` to consume the REST API using JavaScript `fetch()`.

Frontend functionality:

- API login and logout
- Retrieve and display posts
- Create new posts
- Edit existing posts
- Delete posts
- Store API token in browser localStorage

### CORS Configuration

Configured Cross-Origin Resource Sharing (CORS) for API requests.

### Testing

Verified the API through the frontend:

- GET requests retrieve posts.
- POST requests create posts.
- PUT requests update posts.
- DELETE requests remove posts.
- Sanctum authentication protects write operations.

### Technologies Used

- Laravel
- PHP
- Laravel Sanctum
- Laravel API Resources
- RESTful APIs
- JavaScript Fetch API
- JSON
- CORS
