@extends('layouts.app')

@section('content')

<h1>Add Student</h1>

<form action="/students" method="POST">

    @csrf

    <input type="text" name="name" placeholder="Enter name">

    @error('name')
    <p>{{ $message }}</p>
    @enderror

    <br><br>

    <input type="email" name="email" placeholder="Enter email">

    @error('email')
    <p>{{ $message }}</p>
    @enderror

    <br><br>

    <button type="submit">Submit</button>

</form>

@endsection