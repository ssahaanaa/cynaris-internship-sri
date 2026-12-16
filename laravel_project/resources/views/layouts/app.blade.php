<!DOCTYPE html>
<html>

<head>
    <title>Student Management</title>
    <style>
        nav[role="navigation"] svg {
            width: 16px !important;
            height: 16px !important;
            display: inline-block;
        }
    </style>
</head>

<body>

    @include('includes.navbar')

    <main>
        @yield('content')
    </main>

</body>

</html>