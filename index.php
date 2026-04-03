<?php
require_once __DIR__ . '/controllers/VideoController.php';

// Simple Router
$request_uri = $_SERVER['REQUEST_URI'] ?? '/';
$path = parse_url($request_uri, PHP_URL_PATH);

$controller = new VideoController();

if ($path === '/') {
    $controller->index();
} elseif ($path === '/upload') {
    $controller->upload();
} elseif (preg_match('/^\/watch\/(\d+)$/', $path, $matches)) {
    $controller->watch($matches[1]);
} else {
    // Fallback or 404
    header("Location: /");
    exit;
}
