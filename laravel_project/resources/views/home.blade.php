@extends('layouts.app')

@section('title', 'Home')

@section('content')

<section class="hero">
    <h1>Welcome to My Portfolio</h1>
    <p>A collection of my projects, skills and development journey.</p>

    <a href="{{ route('projects.index') }}" class="btn">Explore Projects</a>
    <a href="{{ route('about') }}" class="btn">About Me</a>
</section>

<section class="portfolio-section">
    <h2>My Work</h2>
    <p>Explore the projects I've built using different technologies.</p>

    <a href="{{ route('projects.index') }}" class="btn">View All Projects</a>
</section>

@endsection