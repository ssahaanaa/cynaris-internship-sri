<?php
$name = "Alex";
$age = 20;
$subjects = ["PHP", "Python", "Java"];

echo "Name: $name <br>";
echo "Age: $age <br>";

if ($age >= 18) {
    echo "Adult <br>";
} else {
    echo "Minor <br>";
}

foreach ($subjects as $subject) {
    echo $subject . "<br>";
}
