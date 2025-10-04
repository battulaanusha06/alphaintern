document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.querySelector('.lightbox-img');
    const lightboxCaption = document.querySelector('.lightbox-caption');
    const closeBtn = document.querySelector('.close-btn');
    const prevBtn = document.querySelector('.lightbox-nav.prev');
    const nextBtn = document.querySelector('.lightbox-nav.next');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryContainer = document.querySelector('.gallery-container');

    let currentImageIndex = 0;
    let filteredImages = Array.from(galleryItems); // Initially all images

    // Function to update the lightbox content
    const updateLightbox = (index) => {
        if (filteredImages.length === 0) return;
        currentImageIndex = (index + filteredImages.length) % filteredImages.length;
        const imgElement = filteredImages[currentImageIndex].querySelector('img');
        const overlayText = filteredImages[currentImageIndex].querySelector('.overlay p').textContent;

        lightboxImg.src = imgElement.src;
        lightboxImg.alt = imgElement.alt;
        lightboxCaption.textContent = overlayText;
    };

    // Open Lightbox
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Find the index of the clicked item within the currently filtered images
            const clickedCategory = item.dataset.category || 'all';
            const currentCategory = document.querySelector('.filter-btn.active').dataset.category;

            if (clickedCategory !== currentCategory && currentCategory !== 'all') {
                // If the clicked item doesn't match the current filter, apply its filter
                applyFilter(clickedCategory);
                // Re-evaluate filteredImages after filter change
                filteredImages = Array.from(galleryContainer.querySelectorAll(`.gallery-item:not(.hidden)`));
            } else {
                 filteredImages = Array.from(galleryContainer.querySelectorAll(`.gallery-item:not(.hidden)`));
            }


            const clickedImageIndexInFiltered = filteredImages.indexOf(item);
            if (clickedImageIndexInFiltered !== -1) {
                updateLightbox(clickedImageIndexInFiltered);
                lightbox.classList.add('active');
            }
        });
    });


    // Close Lightbox
    closeBtn.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('active');
        }
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                updateLightbox(currentImageIndex - 1);
            } else if (e.key === 'ArrowRight') {
                updateLightbox(currentImageIndex + 1);
            } else if (e.key === 'Escape') {
                lightbox.classList.remove('active');
            }
        }
    });

    // Lightbox Previous/Next buttons
    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent closing lightbox when clicking button
        updateLightbox(currentImageIndex - 1);
    });

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent closing lightbox when clicking button
        updateLightbox(currentImageIndex + 1);
    });

    // --- Bonus: Image Filters/Categories ---
    const applyFilter = (category) => {
        galleryItems.forEach(item => {
            const itemCategory = item.dataset.category; // Assuming you add data-category to HTML
            if (category === 'all' || itemCategory === category) {
                item.classList.remove('hidden');
                item.style.display = 'block'; // Make sure it's visible for grid
            } else {
                item.classList.add('hidden');
                item.style.display = 'none'; // Hide it
            }
        });
        // Update the array of currently visible images for lightbox navigation
        filteredImages = Array.from(galleryContainer.querySelectorAll(`.gallery-item:not(.hidden)`));
    };

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' to the clicked button
            button.classList.add('active');

            const category = button.dataset.category;
            applyFilter(category);
        });
    });

    // Initial filter application (show all)
    applyFilter('all');
});