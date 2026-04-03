<?php
require_once __DIR__ . '/../models/DB.php';

class VideoController {
    private $db;

    public function __construct() {
        $this->db = DB::getInstance();
    }

    /**
     * Render a view within the common layout
     */
    private function render($view, $data = []) {
        extract($data);
        ob_start();
        include __DIR__ . "/../views/$view.php";
        $content = ob_get_clean();
        include __DIR__ . "/../views/layout.php";
    }

    /**
     * Home Page - Show all videos
     */
    public function index() {
        $stmt = $this->db->query("SELECT * FROM videos ORDER BY created_at DESC");
        $videos = $stmt->fetchAll();
        $heroVideo = $videos[0] ?? null;

        $this->render('home', [
            'pageTitle' => 'Home',
            'videos' => $videos,
            'heroVideo' => $heroVideo
        ]);
    }

    /**
     * Watch Page - Single Video Player
     */
    public function watch($id) {
        $stmt = $this->db->prepare("SELECT * FROM videos WHERE id = ?");
        $stmt->execute([$id]);
        $video = $stmt->fetch();

        if (!$video) {
            header("Location: /");
            exit;
        }

        $this->render('watch', [
            'pageTitle' => $video['title'],
            'video' => $video
        ]);
    }

    /**
     * Upload Page - Form and Action
     */
    public function upload() {
        $error = null;

        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            $title = $_POST['title'] ?? 'Untitled';
            $description = $_POST['description'] ?? '';
            $category = $_POST['category'] ?? 'Uncategorized';
            $release_year = date('Y');
            
            // Handle Thumbnail Upload
            $thumbnail_url = '/assets/img/default-thumb.jpg';
            if (isset($_FILES['thumbnail']) && $_FILES['thumbnail']['error'] === UPLOAD_ERR_OK) {
                $ext = pathinfo($_FILES['thumbnail']['name'], PATHINFO_EXTENSION);
                $filename = uniqid('thumb_') . '.' . $ext;
                $dest = __DIR__ . '/../uploads/thumbnails/' . $filename;
                if (move_uploaded_file($_FILES['thumbnail']['tmp_name'], $dest)) {
                    $thumbnail_url = '/uploads/thumbnails/' . $filename;
                }
            }
            
            // Handle Video Upload
            if (isset($_FILES['video']) && $_FILES['video']['error'] === UPLOAD_ERR_OK) {
                $ext = pathinfo($_FILES['video']['name'], PATHINFO_EXTENSION);
                $filename = uniqid('vid_') . '.' . $ext;
                $dest = __DIR__ . '/../uploads/videos/' . $filename;
                
                if (move_uploaded_file($_FILES['video']['tmp_name'], $dest)) {
                    $video_url = '/uploads/videos/' . $filename;
                    
                    // Insert into DB
                    $stmt = $this->db->prepare("INSERT INTO videos (title, description, thumbnail_url, video_url, category, rating, release_year) VALUES (?, ?, ?, ?, ?, ?, ?)");
                    $stmt->execute([$title, $description, $thumbnail_url, $video_url, $category, 4.5, $release_year]);
                    
                    header("Location: /");
                    exit;
                }
            }
            $error = "Upload failed. Please check your file size and format.";
        }

        $this->render('upload', [
            'pageTitle' => 'Upload Video',
            'error' => $error
        ]);
    }
}
