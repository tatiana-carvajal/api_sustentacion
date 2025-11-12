<?php
header("Content-Type: application/json");

// Nueva API: Álbumes de JSONPlaceholder
$url = "https://jsonplaceholder.typicode.com/albums";

$response = file_get_contents($url);

echo $response;
?>