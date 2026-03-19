document.querySelector("button").addEventListener("click", function() {
    window.open("attachs/Maria Eduarda Rodrigues Molina.pdf");
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({
        behavior: "smooth"
      });
  });
});

const sections = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
  sections.forEach(sec => {
    if(sec.getBoundingClientRect().top < window.innerHeight - 50) {
      sec.classList.add('visible');
    }
  });
});
