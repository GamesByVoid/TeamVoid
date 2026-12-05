const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) target.classList.add('in-view');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.project, .person, .service-list > div, .statement-grid').forEach((item) => observer.observe(item));
