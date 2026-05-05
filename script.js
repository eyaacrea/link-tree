document.addEventListener('DOMContentLoaded', function() {
    
    const btnLinks = document.getElementById('btnLinks');
    const btnDesigns = document.getElementById('btnDesigns');
    const linksSection = document.getElementById('linksSection');
    const designsSection = document.getElementById('designsSection');
    
    function showLinks() {
        btnLinks.classList.add('active');
        btnDesigns.classList.remove('active');
        linksSection.classList.add('active-section');
        designsSection.classList.remove('active-section');
    }
    
    function showDesigns() {
        btnDesigns.classList.add('active');
        btnLinks.classList.remove('active');
        designsSection.classList.add('active-section');
        linksSection.classList.remove('active-section');
    }
    
    btnLinks.addEventListener('click', showLinks);
    btnDesigns.addEventListener('click', showDesigns);
    
    // LIGHTBOX FOR LOGOS (opens inside the page)
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const closeBtn = document.querySelector('.close-lightbox');
    const logoCards = document.querySelectorAll('.logo-card');
    
    logoCards.forEach((card) => {
    card.addEventListener('click', function() {
        const img = this.querySelector('img');
        lightboxImg.src = img.src;
        lightboxCaption.textContent = "";  // ← EMPTY = nothing shows
        lightbox.style.display = 'flex';
    });
});
    
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            lightbox.style.display = 'none';
        });
    }
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.style.display === 'flex') {
            lightbox.style.display = 'none';
        }
    });
});