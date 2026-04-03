<div class="player-container animate-fade-in">
    <div class="video-player-wrapper">
        <video class="video-player" playsinline controls data-poster="<?php echo $video['thumbnail_url']; ?>">
            <source src="<?php echo $video['video_url']; ?>" type="video/mp4" />
        </video>
    </div>

    <div style="margin-top: 40px; display: flex; justify-content: space-between; align-items: flex-start; gap: 40px;">
        <div style="flex: 2;">
            <div style="display: flex; align-items: center; gap: 20px; margin-bottom: 20px;">
                <h1 style="font-size: 2.5rem; font-weight: 800;"><?php echo $video['title']; ?></h1>
                <span style="background: rgba(138, 63, 252, 0.1); color: var(--accent-secondary); padding: 5px 15px; border-radius: 20px; font-weight: 600; font-size: 0.9rem; border: 1px solid rgba(138, 63, 252, 0.3);">
                    <?php echo $video['category']; ?>
                </span>
            </div>
            
            <div style="display: flex; gap: 30px; margin-bottom: 30px; color: var(--text-secondary); font-size: 1.1rem;">
                <span style="display: flex; align-items: center; gap: 8px;"><i data-lucide="star" style="width: 18px; color: gold;"></i> <?php echo $video['rating']; ?></span>
                <span><?php echo $video['release_year']; ?></span>
                <span>HD</span>
                <span>CC</span>
            </div>

            <p style="font-size: 1.2rem; line-height: 1.8; color: var(--text-secondary);">
                <?php echo $video['description']; ?>
            </p>
            
            <div style="margin-top: 40px; display: flex; gap: 15px;">
                <button class="btn" style="background: var(--surface); display: flex; align-items: center; gap: 10px;">
                    <i data-lucide="plus"></i> Add to List
                </button>
                <button class="btn" style="background: var(--surface); display: flex; align-items: center; gap: 10px;">
                    <i data-lucide="share-2"></i> Share
                </button>
            </div>
        </div>
        
        <div style="flex: 1; background: var(--bg-secondary); padding: 30px; border-radius: 20px; border: 1px solid var(--surface);">
            <h3 style="margin-bottom: 20px;">Cast & Credits</h3>
            <div style="display: flex; flex-direction: column; gap: 20px;">
                <div style="display: flex; gap: 15px; align-items: center;">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: #333;"></div>
                    <div>
                        <div style="font-weight: 600;">Director</div>
                        <div style="font-size: 0.9rem; color: var(--text-secondary);">Elena Astra</div>
                    </div>
                </div>
                <div style="display: flex; gap: 15px; align-items: center;">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: #333;"></div>
                    <div>
                        <div style="font-weight: 600;">Soundtrack</div>
                        <div style="font-size: 0.9rem; color: var(--text-secondary);">Cosmic Melodies</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
