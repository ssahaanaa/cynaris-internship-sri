@extends('layouts.app')

@section('title', 'Add Project')

@section('content')
<div class="container">
    <h1>Add Portfolio Project</h1>

    <form action="{{ route('projects.store') }}" method="POST">
        @csrf

        <label>Project Title</label>
        <input type="text" name="title" value="{{ old('title') }}" required>
        @error('title') <p>{{ $message }}</p> @enderror

        <label>Description</label>
        <textarea name="description" required>{{ old('description') }}</textarea>
        @error('description') <p>{{ $message }}</p> @enderror

        <label>Technology</label>
        <input type="text" name="technology" value="{{ old('technology') }}">

        <label>GitHub URL</label>
        <input type="url" name="github_url" value="{{ old('github_url') }}">

        <label>Live Demo URL</label>
        <input type="url" name="live_url" value="{{ old('live_url') }}">

        <button type="submit">Save Project</button>
        <a href="{{ route('projects.index') }}">Cancel</a>
    </form>
</div>
@endsection