<?php
class DB {
    private static $instance = null;
    private $conn;

    private function __construct() {
        $dbPath = __DIR__ . '/../data/database.sqlite';
        try {
            $this->conn = new PDO("sqlite:" . $dbPath);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            $this->conn->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
            $this->initSchema();
        } catch (PDOException $e) {
            die("Connection failed: " . $e->getMessage());
        }
    }

    public static function getInstance() {
        if (self::$instance == null) {
            self::$instance = new DB();
        }
        return self::$instance->conn;
    }

    private function initSchema() {
        $query = "
            CREATE TABLE IF NOT EXISTS videos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                thumbnail_url TEXT,
                video_url TEXT,
                category TEXT,
                rating REAL,
                release_year INTEGER,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );
        ";
        $this->conn->exec($query);
        
        // Seed some data if empty
        $stmt = $this->conn->query("SELECT COUNT(*) FROM videos");
        if ($stmt->fetchColumn() == 0) {
            $this->seedData();
        }
    }

    private function seedData() {
        $videos = [
            [
                'title' => 'Cosmic Journey',
                'description' => 'Explore the vastness of the universe in this stunning 4K documentary.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&h=800&auto=format&fit=crop',
                'video_url' => 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
                'category' => 'Sci-Fi',
                'rating' => 4.8,
                'release_year' => 2024
            ],
            [
                'title' => 'Cyberpunk City',
                'description' => 'A futuristic thriller set in the neon-lit streets of 2142.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=1200&h=800&auto=format&fit=crop',
                'video_url' => 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
                'category' => 'Action',
                'rating' => 4.5,
                'release_year' => 2025
            ],
            [
                'title' => 'Ocean Mysteries',
                'description' => 'Dive deep into the blue and discover creatures of the abyss.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1551244072-5d12893278ab?q=80&w=1200&h=800&auto=format&fit=crop',
                'video_url' => 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
                'category' => 'Nature',
                'rating' => 4.9,
                'release_year' => 2023
            ],
            [
                'title' => 'Sample HLS Stream',
                'description' => 'A professional HLS stream test. Experience sub-second latency and adaptive quality.',
                'thumbnail_url' => 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&h=800&auto=format&fit=crop',
                'video_url' => 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
                'category' => 'Streaming Test',
                'rating' => 5.0,
                'release_year' => 2026
            ]
        ];

        $stmt = $this->conn->prepare("INSERT INTO videos (title, description, thumbnail_url, video_url, category, rating, release_year) VALUES (?, ?, ?, ?, ?, ?, ?)");
        foreach ($videos as $v) {
            $stmt->execute([$v['title'], $v['description'], $v['thumbnail_url'], $v['video_url'], $v['category'], $v['rating'], $v['release_year']]);
        }
    }
}
