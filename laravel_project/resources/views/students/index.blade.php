@extends('layouts.app')

@section('content')

<h1>Students List</h1>

@if(session('success'))
<p>{{ session('success') }}</p>
@endif

@foreach($students as $student)
<p>{{ $student }}</p>
@endforeach

<a href="/students/create">Add Student</a>

@endsection