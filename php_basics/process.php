<?php
session_start();

$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");

$errors = [];

if ($name == "") {
    $errors[] = "Name is required";
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = "Enter a valid email";
}

if (empty($errors)) {
    $_SESSION["name"] = $name;

    echo "Welcome " . htmlspecialchars($name) . "<br>";
    echo "Email: " . htmlspecialchars($email);
} else {
    foreach ($errors as $error) {
        echo htmlspecialchars($error) . "<br>";
    }
}
