// 1. Gallery Image Database
const galleryImages = [
    {
        id: 1,
        category: 'nature',
        title: 'Eldorado Peaks',
        description: 'Dramatic sunrise rays painting the sharp snow-covered peaks of the Pacific Northwest wilderness.',
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
        camera: 'Sony α7R IV',
        lens: 'FE 24-70mm f/2.8 GM',
        exposure: '1/200s · f/8 · ISO 100',
        date: 'Sep 24, 2024',
        tags: ['mountain', 'snow', 'sunrise', 'clouds', 'nature']
    },
    {
        id: 2,
        category: 'nature',
        title: 'Whispering Pines',
        description: 'A quiet morning atmosphere inside the dense, foggy coniferous woods of Oregon.',
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
        camera: 'Canon EOS R5',
        lens: 'RF 50mm f/1.2 L USM',
        exposure: '1/80s · f/2.0 · ISO 400',
        date: 'Oct 02, 2024',
        tags: ['forest', 'trees', 'fog', 'misty', 'morning', 'nature']
    },
    {
        id: 3,
        category: 'nature',
        title: 'Solitude Beach',
        description: 'Golden hours over calm waves meeting the pristine volcanic coastlines of Hawaii.',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        camera: 'Nikon Z7 II',
        lens: 'NIKKOR Z 14-30mm f/4 S',
        exposure: '1/15s · f/11 · ISO 64',
        date: 'Jul 18, 2024',
        tags: ['beach', 'ocean', 'sunset', 'waves', 'nature']
    },
    {
        id: 4,
        category: 'urban',
        title: 'Helix Ascent',
        description: 'A minimalist architectural abstraction of a white spiral staircase in a public art hall.',
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
        camera: 'Leica M11',
        lens: 'Summilux-M 35mm f/1.4 ASPH',
        exposure: '1/60s · f/1.4 · ISO 800',
        date: 'Nov 12, 2024',
        tags: ['stairs', 'minimalist', 'architecture', 'white', 'interior', 'urban']
    },
    {
        id: 5,
        category: 'urban',
        title: 'Neon Metropolis',
        description: 'Long exposure shots capturing the chaotic transit light trails through the central downtown streets.',
        url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80',
        camera: 'Fujifilm X-T5',
        lens: 'XF 16-55mm f/2.8 R LM WR',
        exposure: '4.0s · f/11 · ISO 125',
        date: 'Dec 05, 2024',
        tags: ['city', 'skyscraper', 'night', 'traffic', 'neon', 'urban']
    },
    {
        id: 6,
        category: 'urban',
        title: 'Concrete Harmony',
        description: 'Brutalist modern home blending industrial raw materials with lush natural vegetation.',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        camera: 'Hasselblad X2D',
        lens: 'XCD 38mm f/2.5',
        exposure: '1/120s · f/5.6 · ISO 64',
        date: 'Aug 30, 2024',
        tags: ['house', 'concrete', 'modernism', 'brutalism', 'architecture', 'urban']
    },
    {
        id: 7,
        category: 'space',
        title: 'Andromeda Cradle',
        description: 'Deep field astrophotography resolving star-forming gas structures in the remote nebula cluster.',
        url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
        camera: 'Celestron EdgeHD 11',
        lens: 'HyperStar V4 Focus',
        exposure: '300s · f/2.0 · ISO 1600',
        date: 'Feb 15, 2024',
        tags: ['nebula', 'stars', 'galaxy', 'cosmos', 'space']
    },
    {
        id: 8,
        category: 'space',
        title: 'Celestial Curtains',
        description: 'Vivid green Northern Lights dancing over the frozen wilderness in northern Norway.',
        url: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=80',
        camera: 'Sony α7S III',
        lens: 'FE 14mm f/1.8 GM',
        exposure: '8.0s · f/1.8 · ISO 3200',
        date: 'Mar 22, 2024',
        tags: ['aurora', 'night', 'green', 'stars', 'sky', 'space']
    },
    {
        id: 9,
        category: 'space',
        title: 'Silver Eclipse',
        description: 'A high-contrast telescope capture highlighting detailed crater silhouettes of the waxing crescent moon.',
        url: 'https://images.unsplash.com/photo-1522030299830-16b8d3d049fe?auto=format&fit=crop&w=1200&q=80',
        camera: 'Sky-Watcher Esprit 120ED',
        lens: 'Flattener Focal Adapter',
        exposure: '1/200s · f/7.0 · ISO 200',
        date: 'Apr 11, 2024',
        tags: ['moon', 'craters', 'lunar', 'night', 'space']
    },
    {
        id: 10,
        category: 'portraits',
        title: 'Melancholy Glow',
        description: 'Artistic cinematic studio portrait utilizing highly saturated red and blue neon contrast gels.',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80',
        camera: 'Fujifilm GFX 100S',
        lens: 'GF 110mm f/2 R LM WR',
        exposure: '1/125s · f/2.0 · ISO 100',
        date: 'Jan 08, 2024',
        tags: ['studio', 'neon', 'colors', 'shadow', 'portraits']
    },
    {
        id: 11,
        category: 'portraits',
        title: 'Amber Breeze',
        description: 'Candid outdoor natural lighting portrait capturing soft expressions in warm afternoon winds.',
        url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=80',
        camera: 'Canon EOS R3',
        lens: 'RF 85mm f/1.2 L USM',
        exposure: '1/400s · f/1.2 · ISO 100',
        date: 'May 14, 2024',
        tags: ['natural', 'outdoor', 'sunlight', 'smile', 'portraits']
    },
    {
        id: 12,
        category: 'portraits',
        title: 'Silhouette of Thought',
        description: 'High-contrast black-and-white silhouette capturing elegant profile shadows in geometric lighting.',
        url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
        camera: 'Sony α7R V',
        lens: 'FE 50mm f/1.2 GM',
        exposure: '1/250s · f/2.8 · ISO 200',
        date: 'Jun 19, 2024',
        tags: ['monochrome', 'shadow', 'light', 'profile', 'portraits']
    }
];

// 2. Application State Variables
let filteredImages = [...galleryImages];
let favorites = JSON.parse(localStorage.getItem('aetheria_favorites')) || [];
let activeCategory = 'all';
let searchQuery = '';
let searchDebounceTimeout = null;

// Lightbox specific variables
let currentLightboxIndex = 0;
let slideshowInterval = null;
let slideshowProgressTimeout = null;
let slideshowDuration = 4000; // 4s
let isSlideshowPlaying = false;

// Zoom / Pan variables
let zoomScale = 1.0;
let translateX = 0;
let translateY = 0;
let isDragging = false;
let startX = 0;
let startY = 0;

// DOM Elements cache
const dom = {
    gridContainer: document.getElementById('gallery-grid-container'),
    searchInput: document.getElementById('gallery-search'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    categoriesFilter: document.getElementById('categories-filter'),
    resultsCount: document.getElementById('gallery-results-count'),
    emptyStatePanel: document.getElementById('empty-state-panel'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    
    // Lightbox modal elements
    lightboxModal: document.getElementById('lightbox-modal'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    lightboxSlideshowBtn: document.getElementById('lightbox-slideshow-btn'),
    lightboxZoomInBtn: document.getElementById('lightbox-zoom-in-btn'),
    lightboxZoomOutBtn: document.getElementById('lightbox-zoom-out-btn'),
    lightboxFavBtn: document.getElementById('lightbox-fav-btn'),
    lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
    lightboxPrevBtn: document.getElementById('lightbox-prev-btn'),
    lightboxNextBtn: document.getElementById('lightbox-next-btn'),
    lightboxZoomContainer: document.getElementById('lightbox-zoom-container'),
    lightboxMainImg: document.getElementById('lightbox-main-img'),
    lightboxProgressBar: document.getElementById('lightbox-progress-bar'),
    
    // Lightbox details panel
    detailsPanel: document.getElementById('lightbox-details'),
    imgCategory: document.getElementById('lightbox-img-category'),
    imgTitle: document.getElementById('lightbox-img-title'),
    imgDesc: document.getElementById('lightbox-img-desc'),
    exifCamera: document.getElementById('exif-camera'),
    exifLens: document.getElementById('exif-lens'),
    exifExposure: document.getElementById('exif-exposure'),
    exifDate: document.getElementById('exif-date')
};

// ==========================================================================
// Initialization & Core Rendering Functions
// ==========================================================================

function initApp() {
    setupTheme();
    renderGallery();
    setupEventListeners();
}

// Set up theme from localStorage or default
function setupTheme() {
    const savedTheme = localStorage.getItem('aetheria_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// Render gallery cards dynamically
function renderGallery() {
    dom.gridContainer.innerHTML = '';
    
    // Perform filtering based on state variables
    filteredImages = galleryImages.filter(img => {
        // 1. Category check
        const categoryMatch = activeCategory === 'all' || 
                             (activeCategory === 'favorites' && favorites.includes(img.id)) ||
                             (img.category === activeCategory);
        
        // 2. Search check
        const searchTarget = `${img.title} ${img.description} ${img.category} ${img.tags.join(' ')} ${img.camera}`.toLowerCase();
        const searchMatch = !searchQuery || searchTarget.includes(searchQuery.toLowerCase());
        
        return categoryMatch && searchMatch;
    });

    // Update numbers
    dom.resultsCount.textContent = `Showing ${filteredImages.length} ${filteredImages.length === 1 ? 'image' : 'images'}`;
    
    // Toggle Empty state view
    if (filteredImages.length === 0) {
        dom.emptyStatePanel.classList.remove('hidden');
        dom.gridContainer.style.display = 'none';
        return;
    } else {
        dom.emptyStatePanel.classList.add('hidden');
        dom.gridContainer.style.display = 'grid';
    }

    // Build grid structure
    filteredImages.forEach((img, index) => {
        const isLiked = favorites.includes(img.id);
        const card = document.createElement('article');
        card.className = 'gallery-card';
        card.setAttribute('data-id', img.id);
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `View ${img.title}`);

        card.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${img.url}" alt="${img.title}" loading="lazy">
                <div class="card-overlay">
                    <span class="card-category">${img.category}</span>
                    <h3 class="card-title">${img.title}</h3>
                    <div class="card-footer">
                        <span class="card-camera"><i class="fa-solid fa-camera"></i> ${img.camera}</span>
                        <button class="card-heart-btn ${isLiked ? 'liked' : ''}" data-id="${img.id}" aria-label="Favorite button" onclick="event.stopPropagation(); toggleFavorite(${img.id}, this)">
                            <i class="${isLiked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Card navigation handlers
        card.addEventListener('click', () => {
            openLightbox(index);
        });
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });

        dom.gridContainer.appendChild(card);
    });
}

// ==========================================================================
// Filtering & Actions Logic
// ==========================================================================

// Favorite toggle controller
function toggleFavorite(id, buttonEl) {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    
    // Save to localStorage
    localStorage.setItem('aetheria_favorites', JSON.stringify(favorites));

    // Update DOM element visual states
    if (buttonEl) {
        const icon = buttonEl.querySelector('i');
        if (favorites.includes(id)) {
            buttonEl.classList.add('liked');
            icon.className = 'fa-solid fa-heart';
        } else {
            buttonEl.classList.remove('liked');
            icon.className = 'fa-regular fa-heart';
        }
    }

    // Update active category filters if we are in Favorites tab
    if (activeCategory === 'favorites') {
        renderGallery();
    }
    
    // Sync lightbox favorite button if active
    if (dom.lightboxModal.classList.contains('active') && filteredImages[currentLightboxIndex]?.id === id) {
        updateLightboxFavoriteState();
    }
}

// Global exposure toggle (needed for onclick helper within template string)
window.toggleFavorite = toggleFavorite;

// Debounced Search Handler
function handleSearch(e) {
    searchQuery = e.target.value.trim();
    
    // Toggle Clear button visibility
    if (searchQuery.length > 0) {
        dom.clearSearchBtn.style.display = 'flex';
    } else {
        dom.clearSearchBtn.style.display = 'none';
    }

    // Debounce to optimize DOM manipulation
    clearTimeout(searchDebounceTimeout);
    searchDebounceTimeout = setTimeout(() => {
        renderGallery();
    }, 250);
}

// Clear Search Query helper
function clearSearch() {
    dom.searchInput.value = '';
    searchQuery = '';
    dom.clearSearchBtn.style.display = 'none';
    renderGallery();
    dom.searchInput.focus();
}

// ==========================================================================
// Lightbox Interactive Features
// ==========================================================================

function openLightbox(index) {
    currentLightboxIndex = index;
    dom.lightboxModal.classList.remove('hidden');
    // Force a minor paint cycle before class activation for smooth fade-in
    setTimeout(() => {
        dom.lightboxModal.classList.add('active');
    }, 10);
    
    // Disable document scrolling
    document.body.style.overflow = 'hidden';
    
    loadLightboxImage(index);
}

function closeLightbox() {
    dom.lightboxModal.classList.remove('active');
    setTimeout(() => {
        dom.lightboxModal.classList.add('hidden');
    }, 400); // match transition duration

    // Stop slideshow
    if (isSlideshowPlaying) {
        stopSlideshow();
    }

    // Reset zoom scale
    resetZoom();

    // Enable document scrolling
    document.body.style.overflow = '';
}

function loadLightboxImage(index) {
    if (index < 0 || index >= filteredImages.length) return;
    
    const imgData = filteredImages[index];
    
    // Reset zoom prior to new image load
    resetZoom();

    // Image loading management
    dom.lightboxMainImg.classList.remove('loaded');
    dom.lightboxMainImg.src = imgData.url;
    dom.lightboxMainImg.alt = imgData.title;

    dom.lightboxMainImg.onload = () => {
        dom.lightboxMainImg.classList.add('loaded');
    };

    // Metadata insertion
    dom.lightboxCounter.textContent = `${index + 1} / ${filteredImages.length}`;
    dom.imgCategory.textContent = imgData.category;
    dom.imgTitle.textContent = imgData.title;
    dom.imgDesc.textContent = imgData.description;
    
    dom.exifCamera.textContent = imgData.camera;
    dom.exifLens.textContent = imgData.lens;
    dom.exifExposure.textContent = imgData.exposure;
    dom.exifDate.textContent = imgData.date;

    updateLightboxFavoriteState();

    // Handle progress bar reset for active slideshow
    if (isSlideshowPlaying) {
        restartSlideshowProgressBar();
    }
}

function updateLightboxFavoriteState() {
    const currentImg = filteredImages[currentLightboxIndex];
    if (!currentImg) return;
    
    const isLiked = favorites.includes(currentImg.id);
    const icon = dom.lightboxFavBtn.querySelector('i');
    
    if (isLiked) {
        dom.lightboxFavBtn.classList.add('liked');
        icon.className = 'fa-solid fa-heart';
        dom.lightboxFavBtn.style.color = '#ff4a5a';
    } else {
        dom.lightboxFavBtn.classList.remove('liked');
        icon.className = 'fa-regular fa-heart';
        dom.lightboxFavBtn.style.color = '';
    }
}

// Navigation flows inside lightbox
function navigateLightbox(direction) {
    if (filteredImages.length <= 1) return;
    
    if (direction === 'next') {
        currentLightboxIndex = (currentLightboxIndex + 1) % filteredImages.length;
    } else if (direction === 'prev') {
        currentLightboxIndex = (currentLightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    }
    
    loadLightboxImage(currentLightboxIndex);
}

// Slideshow Autoplay loops
function toggleSlideshow() {
    if (isSlideshowPlaying) {
        stopSlideshow();
    } else {
        startSlideshow();
    }
}

function startSlideshow() {
    isSlideshowPlaying = true;
    const icon = dom.lightboxSlideshowBtn.querySelector('i');
    const text = dom.lightboxSlideshowBtn.querySelector('.btn-text');
    
    icon.className = 'fa-solid fa-pause';
    if (text) text.textContent = 'Pause';
    dom.lightboxSlideshowBtn.classList.add('active');

    // Trigger immediate progression bar animation
    restartSlideshowProgressBar();

    slideshowInterval = setInterval(() => {
        navigateLightbox('next');
    }, slideshowDuration);
}

function stopSlideshow() {
    isSlideshowPlaying = false;
    const icon = dom.lightboxSlideshowBtn.querySelector('i');
    const text = dom.lightboxSlideshowBtn.querySelector('.btn-text');
    
    icon.className = 'fa-solid fa-play';
    if (text) text.textContent = 'Slideshow';
    dom.lightboxSlideshowBtn.classList.remove('active');
    
    clearInterval(slideshowInterval);
    clearTimeout(slideshowProgressTimeout);
    
    // Reset progress bar visual
    dom.lightboxProgressBar.style.transition = 'none';
    dom.lightboxProgressBar.style.width = '0%';
}

function restartSlideshowProgressBar() {
    clearTimeout(slideshowProgressTimeout);
    
    // Cancel transition and drop to 0% width immediately
    dom.lightboxProgressBar.style.transition = 'none';
    dom.lightboxProgressBar.style.width = '0%';
    
    // Trigger repaint, then execute progression transition
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            dom.lightboxProgressBar.style.transition = `width ${slideshowDuration}ms linear`;
            dom.lightboxProgressBar.style.width = '100%';
        });
    });
}

// ==========================================================================
// Zooming & Panning Operations
// ==========================================================================

function handleZoomIn() {
    if (zoomScale < 3.0) {
        zoomScale += 0.5;
        applyZoomTransform();
    }
}

function handleZoomOut() {
    if (zoomScale > 1.0) {
        zoomScale -= 0.5;
        applyZoomTransform();
    }
}

function resetZoom() {
    zoomScale = 1.0;
    translateX = 0;
    translateY = 0;
    applyZoomTransform();
}

function applyZoomTransform() {
    // Clamp values to prevent image flying off completely when scale returns to normal
    if (zoomScale === 1.0) {
        translateX = 0;
        translateY = 0;
        dom.lightboxZoomContainer.classList.remove('zoomed');
    } else {
        dom.lightboxZoomContainer.classList.add('zoomed');
    }
    
    dom.lightboxMainImg.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${zoomScale})`;
}

// Drag & Pan logic for Zoomed mode
function setupDragToPan() {
    const container = dom.lightboxZoomContainer;
    
    container.addEventListener('pointerdown', (e) => {
        if (zoomScale <= 1.0) return;
        
        isDragging = true;
        container.classList.add('dragging');
        startX = e.clientX - translateX;
        startY = e.clientY - translateY;
        container.setPointerCapture(e.pointerId);
    });

    container.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        
        translateX = e.clientX - startX;
        translateY = e.clientY - startY;
        
        applyZoomTransform();
    });

    const stopDragging = (e) => {
        if (!isDragging) return;
        isDragging = false;
        container.classList.remove('dragging');
        try {
            container.releasePointerCapture(e.pointerId);
        } catch(err) {}
    };

    container.addEventListener('pointerup', stopDragging);
    container.addEventListener('pointercancel', stopDragging);

    // Dynamic double click toggles scale
    container.addEventListener('dblclick', () => {
        if (zoomScale > 1.0) {
            resetZoom();
        } else {
            zoomScale = 2.0;
            applyZoomTransform();
        }
    });
}

// ==========================================================================
// Event Listeners Setup
// ==========================================================================

function setupEventListeners() {
    // 1. Search actions
    dom.searchInput.addEventListener('input', handleSearch);
    dom.clearSearchBtn.addEventListener('click', clearSearch);
    
    // 2. Theme Toggle
    dom.themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('aetheria_theme', nextTheme);
    });

    // 3. Category selector tabs
    dom.categoriesFilter.addEventListener('click', (e) => {
        const btn = e.target.closest('.category-btn');
        if (!btn) return;
        
        // Remove active class from sibling selectors
        dom.categoriesFilter.querySelectorAll('.category-btn').forEach(b => {
            b.classList.remove('active');
        });
        
        // Add active status to clicked element
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-category');
        renderGallery();
    });

    // 4. Empty State reset helper
    dom.resetFiltersBtn.addEventListener('click', () => {
        clearSearch();
        activeCategory = 'all';
        dom.categoriesFilter.querySelectorAll('.category-btn').forEach(b => {
            b.classList.remove('active');
            if (b.getAttribute('data-category') === 'all') {
                b.classList.add('active');
            }
        });
        renderGallery();
    });

    // 5. Lightbox navigational click buttons
    dom.lightboxCloseBtn.addEventListener('click', closeLightbox);
    dom.lightboxPrevBtn.addEventListener('click', () => {
        navigateLightbox('prev');
        if (isSlideshowPlaying) stopSlideshow(); // Stop slideshow on manual slide navigation
    });
    dom.lightboxNextBtn.addEventListener('click', () => {
        navigateLightbox('next');
        if (isSlideshowPlaying) stopSlideshow(); // Stop slideshow on manual slide navigation
    });
    
    dom.lightboxZoomInBtn.addEventListener('click', handleZoomIn);
    dom.lightboxZoomOutBtn.addEventListener('click', handleZoomOut);
    dom.lightboxSlideshowBtn.addEventListener('click', toggleSlideshow);
    
    dom.lightboxFavBtn.addEventListener('click', () => {
        const currentImg = filteredImages[currentLightboxIndex];
        if (currentImg) {
            toggleFavorite(currentImg.id, null);
        }
    });

    // 6. Close Lightbox on viewport background click (only when not clicking elements or image)
    dom.lightboxModal.addEventListener('click', (e) => {
        // Close if click target is outside the toolbar, control arrows, detail bar and active zoom wrapper
        if (e.target === dom.lightboxModal || e.target === dom.lightboxViewport) {
            closeLightbox();
        }
    });

    // 7. Physical Keyboard hotkey controls
    document.addEventListener('keydown', (e) => {
        if (!dom.lightboxModal.classList.contains('active')) return;
        
        switch (e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                navigateLightbox('next');
                if (isSlideshowPlaying) stopSlideshow();
                break;
            case 'ArrowLeft':
                navigateLightbox('prev');
                if (isSlideshowPlaying) stopSlideshow();
                break;
            case ' ':
                e.preventDefault(); // stop browser scroll actions
                toggleSlideshow();
                break;
            case '+':
            case '=':
                handleZoomIn();
                break;
            case '-':
            case '_':
                handleZoomOut();
                break;
            case 'f':
            case 'F':
                const currentImg = filteredImages[currentLightboxIndex];
                if (currentImg) {
                    toggleFavorite(currentImg.id, null);
                }
                break;
        }
    });

    // 8. Pointer pan initializer
    setupDragToPan();
}

// Trigger initializations on document load
document.addEventListener('DOMContentLoaded', initApp);
// Backup launch if load is already completed
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initApp();
}
