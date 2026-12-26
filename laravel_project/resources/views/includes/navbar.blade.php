<nav class="navbar">
    <a href="{{ route('home') }}" class="nav-brand">My Portfolio</a>

    <div class="nav-links">
        <a href="{{ route('home') }}">Home</a>
        <a href="{{ route('about') }}">About</a>

        @auth
        <a href="{{ route('dashboard') }}">Dashboard</a>
        <a href="{{ route('posts.index') }}">Blog</a>
        <a href="{{ route('projects.index') }}">Projects</a>
        <a href="{{ route('students.index') }}">Students</a>
        @else
        <a href="{{ route('login') }}">Login</a>
        <a href="{{ route('register') }}">Register</a>
        @endauth
    </div>
</nav>