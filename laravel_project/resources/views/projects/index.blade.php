@extends('layouts.app')

@section('title', 'My Projects')

@section('content')
<div class="container">
    <h1>My Portfolio Projects</h1>

    <a href="{{ route('projects.create') }}">Add New Project</a>

    @if(session('success'))
    <p>{{ session('success') }}</p>
    @endif

    @forelse($projects as $project)
    <div class="project-card">
        <h2>{{ $project->title }}</h2>
        <p>{{ $project->description }}</p>
        <p><strong>Technology:</strong> {{ $project->technology }}</p>

        @if($project->github_url)
        <a href="{{ $project->github_url }}" target="_blank">GitHub</a>
        @endif

        @if($project->live_url)
        <a href="{{ $project->live_url }}" target="_blank">Live Demo</a>
        @endif

        @if($project->user_id === auth()->id())
        <a href="{{ route('projects.edit', $project) }}">Edit</a>

        <form action="{{ route('projects.destroy', $project) }}" method="POST">
            @csrf
            @method('DELETE')
            <button type="submit">Delete</button>
        </form>
        @endif
    </div>
    @empty
    <p>No projects added yet.</p>
    @endforelse
</div>
@endsection