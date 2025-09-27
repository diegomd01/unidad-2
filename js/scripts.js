document.addEventListener("DOMContentLoaded", function() {
  // Lightbox para galería
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxInfo = document.getElementById('lightboxInfo');

  galleryItems.forEach(item => {
    item.addEventListener('click', function() {
      lightboxTitle.textContent = this.dataset.title;
      lightboxImage.src = this.dataset.img;
      lightboxInfo.textContent = this.dataset.info;
    });
  });
});
