<div class="container animate-fade-in" style="max-width: 800px; margin-top: 120px;">
    <h1 style="font-size: 3rem; font-weight: 800; margin-bottom: 20px; text-align: center;">Share Your Story</h1>
    <p style="text-align: center; color: var(--text-secondary); margin-bottom: 50px;">Upload your high-quality video content to AstraStream.</p>

    <?php if (isset($error)): ?>
        <div style="background: rgba(255, 71, 87, 0.1); border: 1px solid #ff4757; color: #ff4757; padding: 15px; border-radius: 12px; margin-bottom: 30px; text-align: center;">
            <i data-lucide="alert-circle" style="width: 18px; vertical-align: middle;"></i> <?php echo $error; ?>
        </div>
    <?php endif; ?>

    <form action="/upload" method="POST" enctype="multipart/form-data" class="upload-form">
        <div class="form-group">
            <label for="title">Video Title</label>
            <input type="text" id="title" name="title" placeholder="Enter a catchy title" required>
        </div>

        <div class="form-group">
            <label for="category">Category</label>
            <select id="category" name="category">
                <option value="Sci-Fi">Sci-Fi</option>
                <option value="Action">Action</option>
                <option value="Nature">Nature</option>
                <option value="Drama">Drama</option>
                <option value="Documentary">Documentary</option>
            </select>
        </div>

        <div class="form-group">
            <label for="description">Description</label>
            <textarea id="description" name="description" rows="5" placeholder="What is this video about?"></textarea>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
            <div class="file-input-wrapper">
                <label>Thumbnail Image</label>
                <div class="drop-zone" id="thumb-zone">
                    <i data-lucide="image"></i>
                    <span>Select Thumbnail</span>
                    <input type="file" name="thumbnail" accept="image/*" required>
                </div>
            </div>
            <div class="file-input-wrapper">
                <label>Video File (MP4)</label>
                <div class="drop-zone" id="video-zone">
                    <i data-lucide="clapperboard"></i>
                    <span>Select Video</span>
                    <input type="file" name="video" accept="video/mp4" required>
                </div>
            </div>
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%; font-size: 1.1rem; padding: 18px;">
            <i data-lucide="upload-cloud"></i> Start Uploading
        </button>
    </form>
</div>

<script>
    // Simple visual feedback for file selection
    document.querySelectorAll('.drop-zone input').forEach(input => {
        input.addEventListener('change', (e) => {
            const fileName = e.target.files[0].name;
            const span = e.target.parentElement.querySelector('span');
            span.textContent = fileName;
            e.target.parentElement.style.borderColor = 'var(--accent-primary)';
        });
    });
</script>
