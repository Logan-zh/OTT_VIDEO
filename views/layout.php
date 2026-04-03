<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($pageTitle) ? $pageTitle . ' | AstraStream' : 'AstraStream - Premium OTT Service'; ?></title>
    
    <!-- SEO Meta Tags -->
    <meta name="description" content="AstraStream - Discover the best movies and TV shows in stunning 4K Quality. Join the future of streaming.">
    <meta name="keywords" content="OTT, Streaming, Movies, TV Shows, 4K, AstraStream">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Outfit:wght@600;700;800;900&display=swap" rel="stylesheet">
    
    <!-- Plyr CSS -->
    <link rel="stylesheet" href="https://cdn.plyr.io/3.7.8/plyr.css" />
    
    <!-- Custom Style -->
    <link rel="stylesheet" href="/assets/css/style.css">
    
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
</head>
<body>
    <nav>
        <div class="logo">ASTRA</div>
        <div class="nav-links">
            <a href="/">Home</a>
            <a href="/movies">Movies</a>
            <a href="/series">TV Series</a>
            <a href="/upload" style="color: var(--accent-secondary); font-weight: 700;">Upload</a>
        </div>
        <div class="nav-actions">
            <a href="/search" class="btn"><i data-lucide="search"></i></a>
            <a href="/login" class="btn btn-primary">Sign In</a>
        </div>
    </nav>

    <main>
        <?php echo $content; ?>
    </main>

    <footer style="padding: 60px 5%; border-top: 1px solid var(--surface); margin-top: 100px; color: var(--text-secondary); text-align: center;">
        <div class="logo" style="margin-bottom: 20px; font-size: 1.5rem;">ASTRA</div>
        <p>&copy; 2026 AstraStream. All rights reserved. Powered by PHP.</p>
        <div class="social-links" style="margin-top: 20px; display: flex; justify-content: center; gap: 20px;">
            <i data-lucide="instagram"></i>
            <i data-lucide="twitter"></i>
            <i data-lucide="youtube"></i>
        </div>
    </footer>

    <!-- Plyr JS & HLS JS -->
    <script src="https://cdn.plyr.io/3.7.8/plyr.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/hls.js@latest"></script>
    <script>
        lucide.createIcons();
        document.addEventListener('DOMContentLoaded', () => {
            const videoElements = document.querySelectorAll('.video-player');
            
            videoElements.forEach(element => {
                const source = element.querySelector('source') ? element.querySelector('source').src : '';
                const isHLS = source.includes('.m3u8');
                
                if (isHLS) {
                    if (Hls.isSupported()) {
                        const hls = new Hls();
                        hls.loadSource(source);
                        hls.attachMedia(element);
                        hls.on(Hls.Events.MANIFEST_PARSED, function() {
                            new Plyr(element);
                        });
                    } else if (element.canPlayType('application/vnd.apple.mpegurl')) {
                        // For Safari native support
                        element.src = source;
                        new Plyr(element);
                    }
                } else {
                    // Standard MP4
                    new Plyr(element);
                }
            });
        });
    </script>
</body>
</html>
