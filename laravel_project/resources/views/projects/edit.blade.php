@extends('layouts.app')

@section('title', 'Edit Project')

@section('content')
<div class="container">
    <h1>Edit Project</h1>

    <form action="{{ route('projects.update', $project) }}" method="POST">
        @csrf
        @method('PUT')

        <label>Project Title</label>
        <input type="text" name="title" value="{{ old('title', $project->title) }}" required>
        @error('title') <p>{{ $message }}</p> @enderror

        <label>Description</label>
        <textarea name="description" required>{{ old('description', $project->description) }}</textarea>
        @error('description') <p>{{ $message }}</p> @enderror

        <label>Technology</label>
        <input type="text" name="technology" value="{{ old('technology', $project->technology) }}">

        <label>GitHub URL</label>
        <input type="url" name="github_url" value="{{ old('github_url', $project->github_url) }}">

        <label>Live Demo URL</label>
        <input type="url" name="live_url" value="{{ old('live_url', $project->live_url) }}">

        <button type="submit">Update Project</button>
        <a href="{{ route('projects.index') }}">Cancel</a>
    </form>
</div>
@endsection