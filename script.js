const card = document.querySelector('.promo-card');

if (card) {
  document.addEventListener('mousemove', (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 4;
    const y = (event.clientY / window.innerHeight - 0.5) * -4;

    card.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
  });

  document.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });
}
