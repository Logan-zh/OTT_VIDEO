<!-- Hero Section -->
<section class="hero animate-fade-in">
    <?php if ($heroVideo): ?>
        <img src="<?php echo $heroVideo['thumbnail_url']; ?>" alt="Hero Background" class="hero-video">
        <div class="hero-content">
            <span style="background: rgba(138, 63, 252, 0.2); color: var(--accent-secondary); padding: 5px 15px; border-radius: 20px; font-weight: 600; font-size: 0.8rem; border: 1px solid var(--accent-primary); margin-bottom: 20px; display: inline-block;">NEW RELEASE</span>
            <h1><?php echo $heroVideo['title']; ?></h1>
            <p><?php echo $heroVideo['description']; ?></p>
            <div style="display: flex; gap: 15px;">
                <a href="/watch/<?php echo $heroVideo['id']; ?>" class="btn btn-primary" style="display: flex; align-items: center; gap: 10px;">
                    <i data-lucide="play"></i> Watch Now
                </a>
                <a href="#" class="btn" style="background: rgba(255, 255, 255, 0.1); backdrop-filter: blur(10px); display: flex; align-items: center; gap: 10px;">
                    <i data-lucide="info"></i> More Info
                </a>
            </div>
        </div>
    <?php endif; ?>
</section>

<!-- Trending Grid -->
<div class="container animate-fade-in" style="animation-delay: 0.2s;">
    <h2 class="section-title"><i data-lucide="trending-up"></i> Trending Now</h2>
    <div class="video-grid">
        <?php foreach ($videos as $video): ?>
            <a href="/watch/<?php echo $video['id']; ?>" style="text-decoration: none; color: inherit;">
                <div class="video-card">
                    <img src="<?php echo $video['thumbnail_url']; ?>" alt="<?php echo $video['title']; ?>" class="video-thumb">
                    <div class="video-info">
                        <div class="video-title"><?php echo $video['title']; ?></div>
                        <div class="video-meta">
                            <span><?php echo $video['release_year']; ?></span> • 
                            <span><?php echo $video['category']; ?></span> • 
                            <span style="color: var(--accent-secondary);"><i data-lucide="star" style="width: 14px; height: 14px; vertical-align: middle;"></i> <?php echo $video['rating']; ?></span>
                        </div>
                    </div>
                </div>
            </a>
        <?php endforeach; ?>
    </div>
</div>

<!-- Recommended -->
<div class="container animate-fade-in" style="animation-delay: 0.4s; padding-top: 0;">
    <h2 class="section-title"><i data-lucide="layout-grid"></i> More to Explore</h2>
    <div class="video-grid">
        <!-- Repeating same for demo -->
        <?php foreach ($videos as $video): ?>
            <a href="/watch/<?php echo $video['id']; ?>" style="text-decoration: none; color: inherit;">
                <div class="video-card">
                    <img src="<?php echo $video['thumbnail_url']; ?>" alt="<?php echo $video['title']; ?>" class="video-thumb">
                    <div class="video-info">
                        <div class="video-title"><?php echo $video['title']; ?></div>
                        <div class="video-meta">
                            <span><?php echo $video['release_year']; ?></span> • 
                            <span><?php echo $video['category']; ?></span>
                        </div>
                    </div>
                </div>
            </a>
        <?php endforeach; ?>
    </div>
</div>
