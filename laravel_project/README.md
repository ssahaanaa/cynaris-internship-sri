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
