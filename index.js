// Faz os itens aparecerem suavemente ao rolar a página
const items = document.querySelectorAll('.timeline-item');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
});

items.forEach(item => {
  observer.observe(item);
});
